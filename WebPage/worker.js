// Cloudflare Worker: serves static website assets + creates toyyibPay bills at /api/pay
// Settings > Variables:  TOYYIB_SECRET (Secret), TOYYIB_CATEGORY, TOYYIB_URL, SITE_URL
//   TOYYIB_URL = https://dev.toyyibpay.com  (testing)  or  https://toyyibpay.com  (live)
//   SITE_URL   = https://my-workshop.dfahim7.workers.dev   (no trailing slash)

// Prices in sen (19900 = RM199). Keep these the same as enrol.html.
const PRICES = {
  sql:        { beginner: 19900, intermediate: 24900, advanced: 29900 },
  python:     { beginner: 19900, intermediate: 24900, advanced: 29900 },
  powerquery: { beginner: 19900, intermediate: 24900, advanced: 29900 },
  powerbi:    { beginner: 19900, intermediate: 24900, advanced: 29900 },
  automate:   { beginner: 14900, intermediate: 19900, advanced: 24900 }
};
const NAMES = {
  sql: 'SQL',
  python: 'Python',
  powerquery: 'Power Query',
  powerbi: 'Power BI',
  automate: 'Power Automate'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Handle payment API route: /api/pay
    if (url.pathname === '/api/pay') {
      const origin = new URL(env.SITE_URL).origin;
      const cors = {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      };
      const reply = (body, status = 200) => Response.json(body, { status, headers: cors });

      if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
      if (request.method !== 'POST' || request.headers.get('Origin') !== origin) {
        return reply({ error: 'Not allowed' }, 403);
      }

      let d;
      try { d = await request.json(); } catch { return reply({ error: 'Bad request' }, 400); }

      const amount = Object.hasOwn(PRICES, d?.course) && Object.hasOwn(PRICES[d.course], d.level)
        ? PRICES[d.course][d.level] : null;
      const name = String(d?.name ?? '').trim().slice(0, 100);
      const email = String(d?.email ?? '').trim();
      const phone = String(d?.phone ?? '').replace(/\D/g, '');
      if (!amount || !name || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 9 || phone.length > 15) {
        return reply({ error: 'Please check your course, level, name, email and phone.' }, 400);
      }

      const title = `${NAMES[d.course]} ${d.level}`;   // max 30: letters, numbers, spaces, _
      const form = new URLSearchParams({
        userSecretKey: env.TOYYIB_SECRET,
        categoryCode: env.TOYYIB_CATEGORY,
        billName: title,
        billDescription: `Course fee for ${title}`,
        billPriceSetting: '1',
        billPayorInfo: '1',
        billAmount: String(amount),
        billReturnUrl: `${env.SITE_URL}/enrol.html`,
        billCallbackUrl: '',
        billExternalReferenceNo: `HOH${Date.now()}`,
        billTo: name,
        billEmail: email,
        billPhone: phone,
        billPaymentChannel: '0',                        // FPX only
        billExpiryDays: '3'
      });

      // toyyibPay returns HTTP 200 even on failure, so check the body.
      try {
        const res = await fetch(`${env.TOYYIB_URL}/index.php/api/createBill`, {
          method: 'POST',
          body: form
        });
        const text = await res.text();
        let code;
        try { code = JSON.parse(text)?.[0]?.BillCode; } catch { /* plain-text error */ }
        if (!code) {
          console.log('createBill failed:', text);
          return reply({ error: 'Payment could not be started.' }, 502);
        }
        return reply({ url: `${env.TOYYIB_URL}/${code}` });
      } catch (err) {
        console.log('createBill error:', err.message);
        return reply({ error: 'Payment could not be started.' }, 502);
      }
    }

    // 2. Everything else → serve static website files (HTML, CSS, JS, images)
    return env.ASSETS.fetch(request);
  }
};
