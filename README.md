# Nexus Economics

**From Process to Profit.** Independent pre-university research by Htet Eaindray Kyaw @ Erry.

A preliminary techno-economic and multi-objective decision-support framework for resource-efficient textile manufacturing in Myanmar.

> Under what technical, economic, and operational conditions can Myanmar's small and medium-sized textile enterprises adopt resource-efficient production technologies while maintaining product quality and industrial competitiveness?

[Cotton Nexus](https://hteteaindraykyaw296.github.io/Inle-Cotton-/) explores cotton processing. This separate companion connects engineering quantities to operating costs, quality, investment recovery and adoption. It follows Cotton Nexus V2 typography and evidence conventions with its own mark and conceptual SVG drawing.

## Getting started

Use Node 24 LTS and npm.

```sh
npm install
npm run dev
npm run test
npm run build
npm run preview -- --base /nexus-economics/
```

Open the Vite development URL or the production preview at http://localhost:4173/nexus-economics/. React, TypeScript, Vite, hash routing, Recharts, Lucide React and Vitest power a static client. Inputs stay in memory until reload. Export JSON to save them.

## Project map

- src/pages contains the overview, six-step demo, process map, feasibility lab, sensitivity and finite Pareto explorer, adoption matrix, evidence register, printable two-page research and management brief, and researcher statement.
- src/components contains shared UI, controls, charts and illustration. src/styles contains the local font setup, responsive and A4 print styles.
- src/data contains assumptions, project links, adoption ratings and evidence. src/lib implements the pure engine, input validation, interchange, sensitivity and dominance. src/tests checks equations and edge cases.
- public/licenses contains the local font licences. .github/workflows/deploy.yml builds and publishes dist.

## Interpretation

Monthly accepted kg = gross kg × (1 − defect fraction). Rejected fabric earns zero revenue and incurs production expense once. Water converts from litres to m³. Resource cost = quantity × tariff. OPEX includes additional wages, other costs and maintenance. Surplus = revenue − OPEX before tax and financing. Unit cost divides OPEX by accepted kg, unavailable at zero yield.

Annual gain B is twelve times the surplus difference. K is capital including overrun. ROI = 100B/K and simple payback = 12K/B months for positive gain and capital. NPV discounts constant annual B at the selected annual percentage over whole years and subtracts K. Cash flow excludes tax, depreciation tax effects, financing and working capital. The break-even defect fraction is 1 − (baseline surplus + intervention OPEX)/(gross kg × price) for equal volumes and positive potential sales.

The base case yields USD 150/month, 16.67 months payback, USD 4,323.42 five-year NPV and 7.5% break-even rejection. The separate illustrative quality ceiling starts at 6%. Decision order covers invalid inputs, quality, annual benefit and NPV. Test ±20% single-factor shocks and ±2 percentage points of rejection. Alternative technologies replace water, heat, dose, rejection, capital and maintenance while retaining the shared lab context. Eligible options maximize water savings and NPV over this finite list. Adoption weights are independent judgments.

## Evidence and limitations

E1 denotes published empirical measurements (none used), E2 secondary context, E3 illustrative assumptions including all default inputs and hypothetical prices, E4 computed results, E5 proposals for validation. The linked UN goals establish alignment only. The three proposed videos remain unverified and excluded. No factory audit, validated dye-to-defect mapping, industrial trials, forecasts or investment advice. No university affiliation or sponsorship. USD is the model currency. The advanced panel can display annual benefit and NPV in MMK with a manual rate and date retained in exports. Future work could add measured batch balances, buyer tests, local tariffs, supplier quotations and pilot validation.

## Scenario exchange 1.0

Cotton Nexus can later serialize this object and offer it as JSON. There is no live synchronization. Import maps technical quantities per gross kg to the intervention and uses base economics unless the optional full model exported by this app is supplied. The four required technical values take precedence. Origin fields are retained as unverified metadata even after edits. CSV provides current inputs and principal results.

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

Use a separate public repository named nexus-economics. Select Settings → Pages → Build and deployment → Source → GitHub Actions. Push main or dispatch Deploy Nexus Economics. It runs npm ci, Vitest and a type-checked build, uploads dist and deploys Pages. Check the workflow environment URL and refresh a hash route. Keep verified URLs in src/data/projectConfig.ts.

## Attribution

The researcher supplied the concept, questions and model specifications. AI assisted with coding, text, illustration and tests. The preliminary results require independent engineering and financial review.
