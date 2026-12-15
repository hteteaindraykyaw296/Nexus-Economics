# Nexus Economics

**From Process to Profit.** Independent pre-university research by Htet Eaindray Kyaw @ Erry.

A preliminary techno-economic and multi-objective decision-support framework for resource-efficient textile manufacturing in Myanmar.

> Under what technical, economic, and operational conditions can Myanmar's small and medium-sized textile enterprises adopt resource-efficient production technologies while maintaining product quality and industrial competitiveness?

[Cotton Nexus](https://hteteaindraykyaw296.github.io/Inle-Cotton-/) explores cotton processing. This separate companion connects engineering quantities to operating costs, quality, investment recovery and adoption. It shares the research initiative and evidence conventions while using its own documentary layout.

## Getting started

Use Node 24 LTS and npm.

```sh
npm install
npm run dev
npm run test
npm run build
npm run preview -- --base /Nexus-Economics/
```

Open the Vite development URL or the production preview at http://localhost:4173/Nexus-Economics/. React, TypeScript, Vite, hash routing, Recharts, Lucide React and Vitest power a static client. Inputs stay in memory until reload. Export JSON to save them.

## Project map

- src/pages contains the overview, six-step demo, process map, feasibility lab, sensitivity and finite Pareto explorer, adoption matrix, evidence register, printable two-page research and management brief, and researcher statement.
- src/components contains shared UI, controls, charts and documentary photography. src/styles contains the local font setup, responsive and A4 print styles.
- src/data contains assumptions, project links, adoption ratings and evidence. src/lib implements the pure engine, input validation, interchange, sensitivity and dominance. src/tests checks equations and edge cases.
- public/licenses contains the local font licences. .github/workflows/deploy.yml builds and publishes dist.

## Workshop guide and accessibility

Use #/community for workshop questions, #/lab for the five-step calculator and #/lab?mode=advanced for complete analysis and exports. Both modes use the same in-memory model. Advanced charts load on demand. Settings are available on the analysis pages. The language selector switches between English and draft Unicode Burmese. The browser remembers language and display currency independently. Burmese copy still needs fluent review. Original titles, names, source links and technical identifiers stay intact. English labels serve as keys in `src/i18n/my.json`. Paired templates live in `src/i18n/messages.ts`, and the simple input descriptions live in `src/data/simpleFields.ts`. No analytics or business data submission is included.

### Your Math

At `#/math`, choose MMK, THB or USD. Display changes leave the USD model untouched. The converter divides by the source quote per USD and multiplies by the target quote per USD. Only **Apply These Rates** adopts experimental quotes for this session.

The cost experiment uses operating currency per supplier currency. With the supplier price fixed, the new cost is the original cost multiplied by `1 + exposedFraction × (newRate / originalRate − 1)`. The Lab converts that result back to USD using the unchanged valuation basis. Equipment replaces investment before overruns. Chemicals replace the shared price per kg with separate consumption for each process. Spare parts are included in total extra monthly maintenance. Restore the saved model before trying another shock. Restoration also discards subsequent Lab edits for that market.

Run `npm run test` and `npm run build`. For the optional browser checks, run `python tests/browser.py` with Python Playwright, Chromium at `/usr/bin/chromium` and Vite running on port 3000. For production preview set `NEXUS_URL=http://localhost:4173/Nexus-Economics/`.

## Documentary credits

All four Commons originals were inspected on 14 December 2026. Their photographers license them under [CC BY-SA 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). Local images retain that license, with full frames resized to 640 and 1440 pixels wide, metadata stripped and WebP compression applied. See src/data/mediaCredits.ts and #/credits for dates, locations and restrictions on interpretation.

- [Hand-weaving in Myanmar](https://commons.wikimedia.org/wiki/File:Hand-weaving_in_Myanmar.jpg) by AVATRAVA
- [Weaving Inle 1](https://commons.wikimedia.org/wiki/File:Weaving_Inle_1.jpg) and [Weaving Inle 4](https://commons.wikimedia.org/wiki/File:Weaving_Inle_4.jpg) by Philip Nalangan
- [Traditional textile work](https://commons.wikimedia.org/wiki/File:Traditional_textile_work.jpg) by Mg Myo Minn Aung

These contextual images establish no financial, social or participatory findings. The geometric brand mark and divider do not represent a specific textile tradition. The external video links in #/stories have no embedded content or reproduced stills.

## Regional model

The header defaults to MMK using the CBM bank-customer rate of 3,697.10 per USD on 10 December 2026. The CBM reference and interbank rates for that day are 2,100 and 3,506.20. The Bank of Thailand reference rate for 14 December 2026 is 34.068 THB per USD. See src/data/exchangeRates.ts and the Market Intelligence page for official sources. These snapshots were checked 14 December 2026. Custom rates require a positive value and date. Switching the display never rewrites stored prices.

Myanmar starts with the original illustrative prices. Thailand uses a separate hypothetical test case with USD 6.50 selling price, 0.50 labour and 2.20 other variable cost per kg and 100 monthly overhead. Both markets retain independent edits during the session. The choices are examples for testing, with no inferred differences between actual national costs.

Planned production (mode 0) is capped at maximum capacity. Full capacity (1) uses all available output. Responsive production (2) divides demand by yield, caps at available output and stops at zero yield. Intervention downtime reduces available output. Both lines face the same orders. The starting demand is 1,000 kg to reproduce the original baseline. Weak, Base and Strong buttons set orders to 60%, 85% and 100% of capacity. Edit orders directly after applying any preset.

Sales are the lesser of demand and acceptable production. Only the intervention receives the assumed price premium. Inventory is acceptable output less sales. Current production, fixed costs and unsold holding costs all enter current expenditure. The model excludes inventory carryover and accounting adjustments. Surplus is linear in demand until the sales ceiling. Break-even interpolates between zero demand and that ceiling using the selected strategy, including holding and fixed costs. No positive sales capacity or negative surplus at the ceiling makes recovery infeasible. With zero overhead a responsive process can break even at idle.

Sensitivity varies one factor at a time. The exchange shock applies ±20% to foreign-invoiced equipment and chemicals at constant valuation rates. Equipment supplier price shocks are separate. Exposure shares begin at zero. The market dashboard separates E2 published context from E3 assumptions, E4 calculations and E5 segment hypotheses. Textile Focus is secondary reporting. Market-level indicators provide contextual evidence but do not establish enterprise-specific demand. Product prices, production costs, and demand scenarios require primary market research and industrial validation.

## Interpretation

Monthly accepted kg = gross kg × (1 − defect fraction). Rejected fabric earns zero revenue and incurs production expense once. Water converts from litres to m³. Resource cost = quantity × tariff. OPEX includes additional wages, other costs and maintenance. Surplus = revenue − OPEX before tax and financing. Unit cost divides OPEX by accepted kg, unavailable at zero yield.

Annual gain B is twelve times the surplus difference. K is capital including overrun. ROI = 100B/K and simple payback = 12K/B months for positive gain and capital. NPV discounts constant annual B at the selected annual percentage over whole years and subtracts K. Cash flow excludes tax, depreciation tax effects, financing and working capital. For equal planned volumes with unrestricted sales, no holding expense or premium, the break-even defect fraction is 1 − (baseline surplus + intervention OPEX)/(gross kg × price) for equal volumes and positive potential sales.

The base case yields USD 150/month, 16.67 months payback, USD 4,323.42 five-year NPV and 7.5% break-even rejection. The separate illustrative quality ceiling starts at 6%. Decision order covers invalid inputs, quality, annual benefit and NPV. Test ±20% single-factor shocks and ±2 percentage points of rejection. Alternative technologies replace water, heat, dose, rejection, capital and maintenance while retaining the shared lab context. Eligible options maximize water savings and NPV over this finite list. Adoption weights are independent judgments.

## Evidence and limitations

E1 denotes published empirical measurements (none used), E2 secondary context, E3 illustrative assumptions including all default inputs and hypothetical prices, E4 computed results, E5 proposals for validation. The linked UN goals establish alignment only. The three proposed videos remain unverified and excluded. No factory audit, validated dye-to-defect mapping, industrial trials, forecasts or investment advice. No university affiliation or sponsorship. USD is the model currency. Currency and market settings are independent. See the regional model below. Future work could add measured batch balances, buyer tests, local tariffs, supplier quotations and pilot validation.

## Scenario exchange 1.0

Cotton Nexus can later serialize this object and offer it as JSON. There is no live synchronization. Import maps technical quantities per gross kg to the intervention and uses base economics unless the optional full model exported by this app is supplied. The four required technical values take precedence. Origin fields are retained as unverified metadata even after edits. CSV provides localized inputs and results. JSON retains these in inputs and results along with market, currency, exchangeRate, modelCurrency and a full precision USD model for re-import. Technical quantities remain physical. Both exports include evidence metadata.

```json
{
  "schemaVersion": "1.0",
  "scenarioId": "illustrative-baseline",
  "scenarioName": "Illustrative production scenario",
  "sourceProject": "Cotton Nexus",
  "evidenceType": "model-assumption",
  "technicalInputs": {
    "waterLitresPerKg": 100,
    "thermalKWhPerKg": 5,
    "chemicalKgPerKg": 0.2,
    "defectRatePercent": 3
  }
}
```

The example is hypothetical. Use nonempty metadata strings up to 160 characters and finite nonnegative numbers. Percentages for rejection and downtime stop at 100. Discount and overruns are capped at 1000%, the horizon at 1–50 whole years and other input magnitudes at ten million.

## Deployment

The public repository is [Nexus-Economics](https://github.com/hteteaindraykyaw296/Nexus-Economics). Select Settings → Pages → Build and deployment → Source → GitHub Actions. Push main or dispatch Deploy Nexus Economics. It runs npm ci, Vitest and a type-checked build, uploads dist and deploys Pages. Check the workflow environment URL and refresh a hash route. Keep verified URLs in src/data/projectConfig.ts.

## Attribution

The researcher supplied the concept, questions and model specifications. AI assisted with coding, layout, text, draft Burmese translation and tests. The preliminary results require independent engineering and financial review.
