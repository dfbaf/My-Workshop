# Power Query for Beginners: Guided Workbook

The Hands-On Hub · 13 chapters · about 6.8 hours including practice

## How to use this workbook

Each chapter follows the same pattern:

1. **Steps**: click-by-click instructions.
2. **Checkpoint**: numbers you should see. If yours match, you are on track.
3. **Practice**: tasks to do on your own.
4. **Quick quiz**: check you understood.

Answers to practice tasks and quizzes are in the **Answer key** at the end. Try first, then check.

**You need:** Excel 2016 or newer (Microsoft 365 recommended) or Power BI Desktop. Download and unzip `powerquery_workbook_files.zip` to a folder such as `C:\powerquery_files`. All data is fictional.

**Files:** `sales_transactions.csv` (messy), `customers.csv`, `orders.csv`, `regions.xlsx`, `regional_report.xlsx`, `wide_sales.xlsx`, and the folder `monthly_sales` (12 files).

**Menu names:** Steps use Excel names. In Power BI Desktop, use **Home > Transform data** to open the editor and **Close & Apply** instead of Close & Load. Menu wording can differ slightly between versions.

---

## Chapter 1: Where Power Query Lives & Connecting to Data (25 min)

**Goal:** Find Power Query and bring data in from a file.

**Steps**

1. Open Excel. Choose **Data > Get Data > From File > From Text/CSV**.
2. Select `sales_transactions.csv` and click **Import**.
3. Look at the preview. Two title lines appear above the real column names. Do not click Load. Click **Transform Data**.
4. In the **Queries** pane on the left, rename the query to `sales_transactions`.
5. Click **Home > Close & Load**. Your data lands on a new sheet.
6. Reopen the query: **Data > Queries & Connections**, then double-click the query.

*Power BI:* **Home > Get data > Text/CSV**, then **Transform Data**.

**Checkpoint**

- Opening the CSV in Notepad shows **231 lines**: 2 title lines, 1 header line and 228 data rows.
- The Queries pane shows exactly **one** query.

**Practice**

1. Connect `orders.csv` and `regions.xlsx` (**From Excel Workbook**, pick the sheet) as separate queries. How many rows does each have?
2. Delete the extra query if you accidentally imported a file twice.

**Pitfall:** Importing the same file twice creates duplicate queries. Check the Queries pane first.

**Quick quiz**

1. What is the difference between **Load** and **Transform Data**?
2. Where do you find Power Query in Excel? In Power BI?

---

## Chapter 2: The Power Query Editor (25 min)

**Goal:** Navigate the editor and understand how queries are built.

**Steps**

1. Connect `customers.csv` and click **Transform Data**.
2. Identify the **ribbon**, the **Queries** pane, the **preview** and the **Applied Steps** pane on the right.
3. Turn on **View > Formula Bar**. Click each Applied Step and watch the preview and formula change.
4. Turn on **View > Column quality**, **Column distribution** and **Column profile**.
5. Click the `segment` column and read its distribution.
6. Right-click a step, choose **Rename**, and give it a clear name such as “Set column types”.
7. Try deleting the last step, then undo it by clicking the earlier step and re-adding it, so you see how steps stack.

**Checkpoint**

- `customers` has **40 rows** and 5 columns, with 100% valid values in Column quality.
- `segment` has **3 distinct values**: Corporate 14, Retail 14, SME 12.

**Practice**

1. Rename every step in `customers` so a colleague could read it.
2. Use Column profile on `city`. How many distinct cities?

**Pitfall:** Editing an earlier step can break the steps after it. Power Query will warn you before inserting a step in the middle.

**Quick quiz**

1. What does the Applied Steps pane record?
2. Why turn on Column quality?

---

## Chapter 3: Shaping Rows & Columns (30 min)

**Goal:** Keep the rows and columns that matter.

**Steps** (query: `sales_transactions`)

1. Click **Home > Remove Rows > Remove Top Rows**, enter `2`, OK.
2. Click **Home > Use First Row as Headers**. The headers are now `order_id` to `unit_price`.
3. Click the first column header, hold Shift and click the last, then right-click and choose **Remove Duplicates**.
4. Click **Home > Choose Columns** and confirm all 7 columns are ticked.
5. Rename the steps clearly.

**Checkpoint**

- After step 2: **228 rows**, 7 columns.
- After step 3: **220 rows**. Eight exact duplicate rows were removed.

**Practice**

1. Use **Choose Columns** to keep only `order_id`, `order_date`, `region`, `product`, `qty` and `unit_price`. How many columns and rows remain?
2. Move `product` to be the second column by dragging its header.

**Pitfall:** “Use First Row as Headers” changes column names. Do it before any step refers to a column.

**Quick quiz**

1. Why remove the top 2 rows before promoting headers?
2. What does Remove Duplicates compare?

---

## Chapter 4: Splitting, Merging & Data Types (35 min)

**Goal:** Get each column into the right shape and type.

**Steps A: customers**

1. Select `customer_name` (values look like “Kumar, Arjun”). Click **Transform > Split Column > By Delimiter**.
2. Choose **Custom**, type ` ,  ` (comma then space), choose **At each occurrence of the delimiter**, OK.
3. Rename the new columns `Last Name` and `First Name`.
4. Select `First Name`, then Ctrl+click `Last Name`. Click **Transform > Merge Columns**. Separator: **Space**. New name: `Full Name`.
5. Select `joined`. Click **Transform > Data Type > Date**.

**Steps B: sales\_transactions**

1. Select `order_date` and set the type to **Date**.
2. Click **Add Column > Date > Month > Name of Month**.
3. Click **Add Column > Date > Year > Year**.

**Checkpoint**

- `customers`: 40 rows. The first row’s Full Name is **Arjun Kumar**.
- `sales_transactions`: `order_date` has **0 errors** in Column quality.

**Practice**

1. Add a **Quarter of Year** column to sales. How many of the 220 rows are in quarter 4?
2. Change `qty` to **Whole Number** and `unit_price` to **Decimal Number**. What happens to `unit_price`? (Chapter 12 explains.)

**Pitfall:** Dates stored as text will not sort or filter correctly. Always set the type.

**Quick quiz**

1. Name two ways to split a column.
2. Why does the order you select columns matter when merging?

---

## Chapter 5: Handling Missing Data & Replacing Values (25 min)

**Goal:** Decide what to do with gaps and typos without breaking refresh.

**Steps A: sales\_transactions**

1. Select `customer` and `region`. Click **Transform > Format > Trim**.
2. With both still selected, click **Transform > Format > Capitalize Each Word**.
3. Select `region`, then **Transform > Replace Values**: replace `Kl` with `Kuala Lumpur`, `K.Lumpur` with `Kuala Lumpur`, `Jb` with `Johor`, and `Johor Bahru` with `Johor`.
4. Click the filter arrow on `qty`, untick **(null)**, OK.

**Steps B: regional\_report.xlsx**

1. Connect to `regional_report.xlsx`, promote headers, set Revenue to Whole Number.
2. Select `Region`, then **Transform > Fill > Down**.

**Checkpoint**

- Before cleaning, `region` has **15 distinct values** and `customer` has **60**. After cleaning, `region` has **5** and `customer` has **15**.
- After removing blank `qty` rows: **214 rows** (6 removed).
- `regional_report`: 15 rows. Blank Region cells go from **10 to 0**.

**Practice**

1. Instead of removing blank `qty`, add a **Conditional Column** `Qty Missing` (Yes/No). How many Yes?
2. After Fill Down, how many distinct regions are in `regional_report`?

**Pitfall:** Fill Down only works if the rows are in the right order. Do not sort first.

**Quick quiz**

1. Why Trim before Replace Values?
2. Fill, drop or flag: how do you choose?

---

## Chapter 6: Custom Columns (30 min)

**Goal:** Create new fields with simple calculations and logic.

**Steps** (continue in `sales_transactions`)

1. Set `qty` to **Whole Number** and `unit_price` to **Decimal Number**. Four cells in `unit_price` show **Error**. (“N/A” is not a number.)
2. For now click **Home > Remove Rows > Remove Errors**. Chapter 12 shows better options.
3. Click **Add Column > Custom Column**. Name: `Revenue`. Formula: `[qty] * [unit_price]`.
4. Click **Add Column > Conditional Column**. Name `Size`. If `Revenue` is greater than `500` then `Large`, else `Small`.

**Checkpoint**

- **210 rows** remain (214 minus 4 errors).
- Size: **65 Large**, **145 Small**.

**Practice**

1. Add `Discounted Revenue` = `[Revenue] * 0.9`. Keep it. (Its total should be **87,614.10** once you do Chapter 7.)
2. Add `Big Order` = Yes when `qty` is 8 or more. How many Yes?

**Pitfall:** Column names in formulas are case-sensitive and must be in square brackets.

**Quick quiz**

1. Write the formula for a text column joining `first` and `last` with a space.
2. What is the Conditional Column dialog good for?

---

## Chapter 7: Group By (25 min)

**Goal:** Summarise sales, counts and averages.

**Steps**

1. Right-click `sales_transactions` in the Queries pane and choose **Reference**. Rename the new query `sales_by_region`.
2. Click **Transform > Group By**, choose **Advanced**.
3. Group by `region`. Add aggregation `Total Revenue` = Sum of `Revenue`. Add `Orders` = Count Rows.
4. Click **Home > Close & Load**.

**Checkpoint** (5 rows)

- Sabah: 24,073 revenue, 43 orders
- Johor: 22,092, 44
- Kuala Lumpur: 20,844, 41
- Penang: 15,910, 42
- Selangor: 14,430, 40
- Total revenue **97,349**, total orders **210**.

**Practice**

1. Group the original query by `product`. How many rows? Which 3 products earn the most?
2. Add **Sum of Discounted Revenue** to the region table. Does the total match 87,614.10?

**Pitfall:** Group By replaces the detail rows. Use **Reference** or **Duplicate** first if you also need the detail.

---

## Chapter 8: Merging & Appending Queries (40 min)

**Goal:** Join and stack tables like a database user.

**Steps A: Merge**

1. Make sure `orders`, `customers` and `regions` are loaded as queries. In `orders`, set `order_date` to Date and `amount` to Whole Number.
2. Select `orders`. Click **Home > Merge Queries > Merge Queries as New**.
3. Top table `orders`: click `customer_id`. Bottom table `customers`: click `customer_id`. Join Kind: **Left Outer**. OK.
4. Rename the new query `orders_with_customers`. Click the expand icon on the `customers` column. Tick `Full Name` and `segment`, untick “Use original column name as prefix”.
5. In Applied Steps, click the gear next to the **Merged Queries** step and change Join Kind to **Inner**. Note the row count, then change it back to Left Outer.

**Steps B: Combine a folder**

1. **Data > Get Data > From File > From Folder**. Browse to `monthly_sales`. Click **Combine > Combine & Transform Data**, then OK.
2. Add a custom column `Revenue` = `[qty] * [unit_price]`.
3. Use **Group By** on `Source.Name` with Sum of `Revenue` to check.

**Checkpoint**

- Left join: **150 rows**. `segment` is empty (null) for **3** rows (customer C999 does not exist).
- Inner join: **147 rows**.
- Folder combine: **182 rows** from **12 files**. Total revenue **61,773**.

**Practice**

1. Merge `orders` with `regions` on `region_id` and expand `region_name`. How many rows and how many nulls?
2. Use **Append Queries as New** to stack `orders` on top of itself. How many rows?

**Pitfall:** Duplicate keys in the lookup table multiply rows. Always compare row counts before and after a merge.

**Quick quiz**

1. Merge or append: which adds columns?
2. Why check the row count after a merge?

---

## Chapter 9: Pivot & Unpivot (25 min)

**Goal:** Reshape wide data into long data, and back.

**Steps**

1. **Data > Get Data > From File > From Excel Workbook**. Choose `wide_sales.xlsx`, sheet `Sheet1`, then **Transform Data**.
2. Click the `Product` header. Click **Transform > Unpivot Columns > Unpivot Other Columns**.
3. Rename `Attribute` to `Month` and `Value` to `Revenue`.
4. Duplicate the query. In the copy, select `Month` and click **Transform > Pivot Column**. Values column `Revenue`. Under Advanced options choose **Don’t Aggregate**.

**Checkpoint**

- Unpivoted table: **144 rows** (12 products × 12 months). Revenue adds up to **490,933**.
- Pivoted copy: **12 rows and 13 columns**. Month columns appear in alphabetical order (Apr, Aug, Dec...).

**Practice**

1. Which product had the highest December revenue in the unpivoted table?
2. Filter the unpivoted table to `Month` = Dec. How many rows?

**Pitfall:** Unpivot is usually the right shape for reporting. Pivot is for summaries.

**Quick quiz**

1. When do you use Unpivot Other Columns?
2. Why does Pivot put months in alphabetical order?

---

## Chapter 10: Parameters & Dynamic Paths (25 min)

**Goal:** Make queries flexible enough to reuse.

**Steps**

1. In `orders`, add **Add Column > Date > Year > Year**.
2. Click **Home > Manage Parameters > New Parameter**. Name `SelectedYear`. Type **Whole Number**. Current Value `2025`. OK.
3. Click the filter arrow on the `Year` column, choose **Number Filters > Equals** and type `2025`.
4. In the formula bar, replace `2025` with `SelectedYear` and press Enter.
5. Click the `SelectedYear` parameter in the Queries pane, change its Current Value to `2024`, and click back to `orders`.

**Checkpoint**

- 2025: **95 rows**, amount total **42,816**.
- 2024: **55 rows**, amount total **27,106**.

**Practice**

1. Reload a fresh copy of `orders`. Create a parameter `MinAmount` = 500 and filter `amount` greater than `MinAmount`. How many orders (all years)?
2. Create a text parameter `FolderPath` and use it in the Source step of a query.

**Pitfall:** Parameter names must match exactly in the formula, including capitals.

**Quick quiz**

1. What is the benefit of a parameter?
2. What goes wrong if the parameter type does not match the column type?

---

## Chapter 11: Introduction to M Language (30 min)

**Goal:** Peek under the hood and tweak what the interface generates.

**Steps**

1. Open `sales_transactions`. Click **Home > Advanced Editor**.
2. Read the structure: it starts with `let`, each line is a named step, and `in` returns the last step.
3. Close the editor. Click the filter arrow on `region` and tick only **Sabah**.
4. Look at the formula bar. It reads like `= Table.SelectRows(..., each ([region] = "Sabah"))`.
5. Change `"Sabah"` to `"Johor"` directly in the formula bar and press Enter.
6. Delete this filter step when you are done.

**Checkpoint** (on the 210-row table from Chapter 6)

- Sabah: **43 rows**. Johor: **44 rows**.

**Practice**

1. Filter to Penang by editing the text. How many rows?
2. In the Advanced Editor, find the step that removed the top rows. What is the number in it?

**Pitfall:** M is case-sensitive. Do not rename a step without updating every line that refers to it.

**Quick quiz**

1. What do `let` and `in` do?
2. Is `Region` the same as `region` in M?

---

## Chapter 12: Error Handling (30 min)

**Goal:** Find and fix transformation errors before they break refresh.

**Steps**

1. Right-click `sales_transactions`, choose **Duplicate**, and name the copy `sales_errors_demo`.
2. In its Applied Steps, delete the **Removed Errors** step and every step after it. The 4 error cells in `unit_price` reappear.
3. Click one **Error** cell. Read the message at the bottom: “We couldn’t convert to Number”.
4. Try each fix and compare: **Home > Remove Rows > Remove Errors**, then undo; **Transform > Replace Errors** with `0`, then undo; **Home > Keep Rows > Keep Errors** to see only the bad rows.
5. Optional: copy `customers.csv`, rename a column in the copy, point a query at it and refresh. Note the “column wasn’t found” error. Then point the query at a missing path and note the “Could not find file” error.

**Checkpoint**

- 214 rows before any fix, with **4** error cells.
- Remove Errors: **210 rows**. Replace Errors with 0: **214 rows**. Keep Errors: **4 rows**.

**Practice**

1. Replace errors with `null` instead. How many rows have a null `unit_price`?
2. Which fix is safest if revenue totals must not be understated? Explain why.

**Pitfall:** Errors often show up only on refresh. Test with a small dataset first.

**Quick quiz**

1. Name three common causes of errors.
2. Remove Errors vs Replace Errors: what is the difference?

---

## Chapter 13: Final Project: End-to-End Pipeline (60 min)

**Goal:** Take raw files to a clean output table in one repeatable query set.

**The brief:** Show total order amount for each region, split by customer segment.

**Steps**

1. Load `customers.csv`, `orders.csv` and `regions.xlsx` as separate queries. Set data types. In `customers`, split the name and build `Full Name` (Chapter 4).
2. Merge `orders` with `customers` (Left Outer on `customer_id`) as a new query. Expand `segment`.
3. Select `segment`. Click **Transform > Replace Values**: find `null`, replace with `Unknown`.
4. Merge the result with `regions` on `region_id`. Expand `region_name`.
5. Remove columns you do not need. Keep `region_name`, `segment`, `amount`.
6. Select `segment`. Click **Transform > Pivot Column**. Values column `amount`, aggregation **Sum**.
7. Rename the query `region_segment_report`. **Close & Load** to a table.

**Checkpoint** (amount, whole numbers)

| Region | Corporate | Retail | SME | Unknown |
| --- | --- | --- | --- | --- |
| Johor | 3,229 | 6,293 | 2,817 | 0 |
| Kuala Lumpur | 6,440 | 5,052 | 4,860 | 454 |
| Penang | 5,091 | 4,554 | 3,007 | 0 |
| Sabah | 2,345 | 3,853 | 3,686 | 728 |
| Selangor | 7,536 | 3,925 | 6,052 | 0 |

- Region totals: Selangor 17,513; Kuala Lumpur 16,806; Penang 12,652; Johor 12,339; Sabah 10,612.
- Grand total **69,922**. Unknown segment **1,182**. The query reads **150** orders.

**Practice: the refresh test**

1. Open `orders.csv` and add a row: `O0151,C001,2025-12-01,100,R01`. Save and close it.
2. In Excel click **Data > Refresh All**. What happens to the Kuala Lumpur / Corporate cell and the grand total?
3. Remove your test row again and refresh.

**Deliverable:** one query set that refreshes with a single click.

**Quick quiz**

1. Why use a Left Outer merge here?
2. What would break if someone renamed `region_id` in the file?

---

## Answer key

**Chapter 1.** Practice: `orders` has **150** rows and `regions` has **5**. Quiz: (1) Load puts the data as-is into Excel or the model. Transform Data opens the editor so you can clean first. (2) Excel: Data > Get Data. Power BI: Home > Transform data.

**Chapter 2.** Practice: 5 distinct cities. Quiz: (1) Every transformation, in order. The steps replay on each refresh. (2) It shows blanks, errors and distinct values at a glance.

**Chapter 3.** Practice: 6 columns, 220 rows. Quiz: (1) Otherwise the title lines would become the headers. (2) Rows that are identical in every selected column.

**Chapter 4.** Practice: (1) **55** rows are in quarter 4. (2) 4 cells in `unit_price` become errors because “N/A” is text. Quiz: (1) By delimiter, by number of characters, by positions. (2) The merge joins columns in the order you select them.

**Chapter 5.** Practice: (1) **6** Yes. (2) **5** distinct regions. Quiz: (1) Stray spaces make “penang “ different from “Penang”, so the replace would not match. (2) Fill when a sensible value exists, drop when the row is useless, flag when the gap itself is worth analysing.

**Chapter 6.** Practice: (1) Total discounted revenue is **87,614.10**. (2) **55** Yes. Quiz: (1) `[first] & " " & [last]`. (2) Building if/else columns without writing code.

**Chapter 7.** Practice: (1) **12** rows. Top 3: Office Chair 30,660; Monitor Stand 12,920; Backpack 11,223. (2) Yes, the total is 87,614.10. Quiz: Group By replaces the detail rows with one row per group.

**Chapter 8.** Practice: (1) **150** rows, **0** nulls. (2) **300** rows. Quiz: (1) Merge. (2) Duplicate keys multiply rows without any warning.

**Chapter 9.** Practice: (1) **Notebook A5** (Dec). (2) **12** rows. Quiz: (1) When column headers are really values, such as months. (2) The pivot sorts new column names alphabetically.

**Chapter 10.** Practice: (1) **68** orders. (2) The Source step then reads its path from the parameter. Quiz: (1) Change one value and every query using it updates. (2) The filter fails or returns nothing, for example text compared with a number.

**Chapter 11.** Practice: (1) **42** Penang rows. (2) The number is **2**. Quiz: (1) `let` defines named steps, `in` returns the final one. (2) No. M is case-sensitive.

**Chapter 12.** Practice: (1) **4** rows have a null `unit_price`. (2) Replace Errors, because Remove Errors deletes rows and lowers totals. But 0 or null still hides the problem, so also keep a record of how many were replaced. Quiz: (1) Type mismatch, missing column, broken file path. (2) Remove deletes the rows; Replace keeps them with a substitute value.

**Chapter 13.** Practice: Kuala Lumpur / Corporate becomes **6,540** and the grand total **70,022**. Quiz: (1) To keep every order, even those whose customer is missing. (2) The merge would fail or return nulls, and the refresh would show a “column wasn’t found” error.
