// Serves the website and creates toyyibPay bills at /api/pay.
// TOYYIB_URL and TOYYIB_CATEGORY are set in the Cloudflare dashboard.
// TOYYIB_SECRET is added in Cloudflare as a Secret. Never write it in a file.

// Level names and prices are edited in prices.js
import { getLevelName, PRICES } from './prices.js';
import { DurableObject } from 'cloudflare:workers';

const NAMES = { sql: 'SQL', python: 'Python', powerquery: 'Power Query', powerbi: 'Power BI', automate: 'Power Automate', career: 'Career Support' };

// Stores the homepage page-view total.
export class VisitCounter extends DurableObject {
  async count(add) {
    return this.ctx.storage.transaction(async storage => {
      const total = Number(await storage.get('total')) || 0;
      const nextTotal = add ? total + 1 : total;
      if (add) await storage.put('total', nextTotal);
      return nextTotal;
    });
  }
}

// Asks toyyibPay for the real status. The status in the web address can be edited
// by anyone, so it is never used to show a success page.
async function paymentReturn(url, env) {
  const code = url.searchParams.get('billcode') ?? '';
  let state = url.searchParams.get('status_id') === '3' ? 'failed' : 'pending';

  if (/^[A-Za-z0-9]{4,40}$/.test(code)) {
    try {
      const res = await fetch(`${env.TOYYIB_URL}/index.php/api/getBillTransactions`, {
        method: 'POST', body: new URLSearchParams({ billCode: code })
      });
      const list = await res.json();
      // 1 = paid, 2 or 4 = pending, 3 = unsuccessful
      const seen = new Set(list.map(t => String(t.billpaymentStatus)));
      if (seen.has('1')) state = 'success';
      else if (seen.has('2') || seen.has('4')) state = 'pending';
      else if (seen.has('3')) state = 'failed';
    } catch (err) {
      console.log('status check failed:', err.message);
    }
  }

  const page = new URL(`/payment-${state}.html`, url.origin);
  if (code) page.searchParams.set('ref', code);
  // Course and level let the "Try again" button reopen the same choice.
  const order = /^HOH-([a-z]+)-([a-z]+)-\d+$/.exec(url.searchParams.get('order_id') ?? '');
  if (order) { page.searchParams.set('course', order[1]); page.searchParams.set('level', order[2]); }
  return Response.redirect(page.href, 302);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Count homepage page views: POST adds one, GET only reads the total.
    if (url.pathname === '/api/visits') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'GET, POST' } });
      }
      const add = request.method === 'POST';
      if (add && request.headers.get('Origin') !== url.origin) {
        return Response.json({ error: 'Not allowed' }, { status: 403 });
      }
      const counter = env.VISITS.get(env.VISITS.idFromName('site'));
      return Response.json({ total: await counter.count(add) }, { headers: { 'Cache-Control': 'no-store' } });
    }

    // toyyibPay sends the student here after payment.
    if (url.pathname === '/api/return') return paymentReturn(url, env);

    if (url.pathname !== '/api/pay') return env.ASSETS.fetch(request);

    const reply = (body, status = 200) => Response.json(body, { status });
    // Only accept requests sent by pages on this website.
    if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin) {
      return reply({ error: 'Not allowed' }, 403);
    }
    if (!env.TOYYIB_SECRET) {
      console.log('TOYYIB_SECRET is not set');
      return reply({ error: 'Payment is not set up yet.' }, 500);
    }

    let d;
    try { d = await request.json(); } catch { return reply({ error: 'Bad request' }, 400); }

    const amount = Object.hasOwn(PRICES, d?.course) && Object.hasOwn(PRICES[d.course], d.level)
      ? Math.round(PRICES[d.course][d.level] * 100) : null;   // toyyibPay uses sen
    const name = String(d?.name ?? '').trim().slice(0, 100);
    const email = String(d?.email ?? '').trim();
    const phone = String(d?.phone ?? '').replace(/\D/g, '');
    if (!amount || !name || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 9 || phone.length > 15) {
      return reply({ error: 'Please check your course, level, name, email and phone.' }, 400);
    }

    // toyyibPay allows max 30 characters: letters, numbers, spaces, _
    const title = `${NAMES[d.course]} ${getLevelName(d.course, d.level)}`.replace(/[^A-Za-z0-9 _]/g, '').slice(0, 30);
    const form = new URLSearchParams({
      userSecretKey: env.TOYYIB_SECRET,
      categoryCode: env.TOYYIB_CATEGORY,
      billName: title,
      billDescription: `Course fee for ${title}`,
      billPriceSetting: '1',
      billPayorInfo: '1',
      billAmount: String(amount),
      billReturnUrl: `${url.origin}/api/return`,
      billCallbackUrl: '',
      billExternalReferenceNo: `HOH-${d.course}-${d.level}-${Date.now()}`,
      billTo: name,
      billEmail: email,
      billPhone: phone,
      billPaymentChannel: '0',                        // FPX (online banking)
      billExpiryDays: '3',
      enableDuitNowQR: '1',                           // also offer DuitNow QR
      chargeDuitNowQR: '0'                            // you pay the QR fee ('1' = student pays)
    });

    // toyyibPay returns HTTP 200 even on failure, so check the body.
    try {
      const createBill = async () => {
        const res = await fetch(`${env.TOYYIB_URL}/index.php/api/createBill`, { method: 'POST', body: form });
        return res.text();
      };
      let text = await createBill();
      // If DuitNow QR is not activated yet, still let the student pay by FPX.
      if (text.includes('DuitNow QR is not activated')) {
        console.log('DuitNow QR is not activated on this toyyibPay account; using FPX only');
        form.delete('enableDuitNowQR');
        form.delete('chargeDuitNowQR');
        text = await createBill();
      }
      let code;
      try { code = JSON.parse(text)?.[0]?.BillCode; } catch { /* plain-text error */ }
      if (!code) { console.log('createBill failed:', text); return reply({ error: 'Payment could not be started.' }, 502); }
      return reply({ url: `${env.TOYYIB_URL}/${code}` });
    } catch (err) {
      console.log('createBill error:', err.message);
      return reply({ error: 'Payment could not be started.' }, 502);
    }
  }
};