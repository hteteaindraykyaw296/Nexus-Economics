import { useState, lazy, Suspense } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useText } from "../data/language";
import { simpleFields } from "../data/simpleFields";
import { fields, type Field, marketDefaults } from "../data/scenarios";
import { useLab } from "../components/common/UI";
import { validField } from "../lib/validation";
import { useCurrency } from "../lib/currency";
import { calculate, fmt } from "../lib/economics";
import { initial } from "../lib/export";
const Advanced = lazy(() => import("./FeasibilityLab"));
const stages: Field[][] = [
  ["capacity", "volume", "defect"],
  [
    "other",
    "labour",
    "fixed",
    "water",
    "waterPrice",
    "heat",
    "heatPrice",
    "electric",
    "powerPrice",
    "chemical",
    "chemicalPrice",
  ],
  ["demand", "price", "holding"],
  [
    "capital",
    "maintenance",
    "newWater",
    "newHeat",
    "newElectric",
    "newChemical",
    "newDefect",
    "downtime",
  ],
  [],
];
export default function Lab() {
  const [params, setParams] = useSearchParams(),
    t = useText();
  const advanced = params.get("mode") === "advanced";
  const step = Math.max(
    0,
    Math.min(4, (parseInt(params.get("step") || "1") || 1) - 1),
  );
  const compare = params.get("compare") !== "no";
  function choose(v: boolean) {
    setParams(
      { step: String(step + 1), compare: v ? "yes" : "no" },
      { replace: true },
    );
  }
  const { m, set, market } = useLab(),
    { currency, convert, usd, money } = useCurrency();
  const [draft, edit] = useState<Partial<Record<Field, string>>>({});
  const { a, b, gain, payback, roi, npv } = calculate(m);
  const labels = [
    t("Production"),
    t("Costs"),
    t("Sales", "အရောင်း"),
    t("Alternative"),
    t("Results"),
  ];
  const questions = [
    t("How much textile do you produce?"),
    t("How much do your materials and resources cost?"),
    t("How much can you sell?"),
    t("Would you like to compare an alternative?"),
    t("Understand the results"),
  ];
  const active = stages[step].filter(
    (k) => !(step === 3 && !compare) && !(k === "volume" && m.strategy !== 0),
  );
  const invalid = (k: Field) =>
    draft[k] !== undefined &&
    (!draft[k]?.trim() ||
      !validField(
        k,
        fields[k][1].includes("USD") ? usd(Number(draft[k])) : Number(draft[k]),
      ));
  const blocked = active.some(invalid);
  function go(i: number) {
    edit({});
    setParams({ step: String(i + 1), compare: compare ? "yes" : "no" });
  }
  function change(k: Field, value: string) {
    edit({ ...draft, [k]: value });
    const v = fields[k][1].includes("USD") ? usd(Number(value)) : Number(value);
    if (value.trim() && validField(k, v)) set({ ...m, [k]: v });
  }
  return (
    <>
      <div className="modes">
        <Link to="/math">{t("Your Math")}</Link>
        <Link className={advanced ? "" : "chosen"} to="/lab">
          {t("Simple Mode")}
        </Link>
        <Link className={advanced ? "chosen" : ""} to="/lab?mode=advanced">
          {t("Advanced Research Mode")}
        </Link>
      </div>
      {advanced ? (
        <div>
          <Suspense fallback={<p role="status">{t("Loading…")}</p>}>
            <Advanced />
          </Suspense>
        </div>
      ) : (
        <div className="basic">
          <h1>{t("Production cost calculator")}</h1>
          <p>
            {t(
              "Start with an example or enter your own figures. The defaults are hypothetical. Your entries stay in this browser.",
            )}
          </p>
          <div className="steps">
            {labels.map((v, i) => (
              <button
                key={i}
                disabled={blocked && step !== i}
                aria-current={step === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                {i + 1}. {v}
              </button>
            ))}
          </div>
          <div className="workbench">
            <article>
              <small>
                {t("Step")} {step + 1} / 5
              </small>
              <h2>{questions[step]}</h2>
              {step === 0 && (
                <label>
                  {t("Production plan")}
                  <select
                    value={m.strategy}
                    onChange={(e) => set({ ...m, strategy: +e.target.value })}
                  >
                    <option value={0}>{t("Use my planned amount")}</option>
                    <option value={1}>{t("Use full capacity")}</option>
                    <option value={2}>{t("Match expected demand")}</option>
                  </select>
                </label>
              )}
              {step === 1 && (
                <p>
                  {t(
                    "Use zero for anything you do not use. Count each cost once.",
                  )}
                </p>
              )}
              {step === 2 && (
                <div className="demands">
                  {[60, 85, 100].map((v, i) => (
                    <button
                      className="outline"
                      key={v}
                      onClick={() =>
                        change("demand", String((m.capacity * v) / 100))
                      }
                    >
                      {[t("Weak"), t("Base", "ပုံမှန်"), t("Strong")][i]} {v}%
                    </button>
                  ))}
                </div>
              )}
              {step === 3 && (
                <label>
                  <input
                    type="checkbox"
                    checked={compare}
                    onChange={(e) => choose(e.target.checked)}
                  />
                  {t("Compare equipment and resource use")}
                </label>
              )}
              {active.map((k) => {
                const [en, my, hint, mm] = simpleFields[k]!,
                  unit = fields[k][1],
                  cash = unit.includes("USD");
                return (
                  <label key={k}>
                    {t(en, my)} ·{" "}
                    {t(
                      unit,
                      unit.replace("/mo", "/လ").replace("years", "နှစ်"),
                    ).replace("USD", currency)}
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={cash ? convert(1e7) : (fields[k][3] ?? 1e7)}
                      step="any"
                      aria-describedby={"hint-" + k}
                      aria-invalid={invalid(k)}
                      value={
                        draft[k] ??
                        (cash ? +convert(m[k]).toPrecision(13) : m[k])
                      }
                      onChange={(e) => change(k, e.target.value)}
                    />
                    <span id={"hint-" + k}>{t(hint, mm)}</span>
                    {invalid(k) && (
                      <strong role="alert">
                        {t(
                          "Enter a number from 0 to ",
                          "၀ မှ ဤပမာဏအထိ ကိန်းတစ်ခု ဖြည့်ပါ — ",
                        )}
                        {fmt(cash ? convert(1e7) : (fields[k][3] ?? 1e7))}
                      </strong>
                    )}
                  </label>
                );
              })}
              {step === 4 && (
                <>
                  <p>
                    {t(
                      "Example or user-entered assumptions · Calculated results",
                    )}{" "}
                    · {t(market, market === "Myanmar" ? "မြန်မာ" : "ထိုင်း")} ·{" "}
                    {currency}
                  </p>
                  <p>
                    {t(
                      "All production costs count this month, including unsold cloth. The balance is before tax and financing.",
                    )}
                  </p>
                  {compare && (
                    <>
                      <h3>{t("If you change the process")}</h3>
                      <dl>
                        {[
                          [
                            t("Monthly running cost savings"),
                            money(a.opex - b.opex),
                          ],
                          [t("Change in monthly balance"), money(gain)],
                          [
                            t("Time to recover equipment cost"),
                            payback
                              ? fmt(payback) + t(" months", " လ")
                              : t("No payback estimate"),
                          ],
                          [
                            t("Annual benefit compared with investment cost"),
                            roi === null ? "—" : fmt(roi) + "%",
                          ],
                          [
                            t(
                              "Estimated value of future benefits after equipment cost",
                            ),
                            money(npv),
                          ],
                        ].map(([name, value]) => (
                          <div key={name}>
                            <dt>{name}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p>
                        {t("Future benefits use")} {m.years}{" "}
                        {t("years at an annual discount rate of")} {m.discount}
                        %. {t("You can change both in Advanced Research Mode.")}
                      </p>
                      {m.newDefect > m.limit && (
                        <p>
                          {t("The alternative exceeds your quality limit.")}
                        </p>
                      )}
                    </>
                  )}
                  <h3>{t("What could change?")}</h3>
                  <p>
                    {t(
                      "Orders, energy prices and repairs can change the result. Check the figures against your records and test cloth quality before making a commitment.",
                    )}
                  </p>
                  <button onClick={() => window.print()}>
                    {t("Print results")}
                  </button>
                </>
              )}
              <div className="actions">
                {step > 0 && (
                  <button
                    className="outline"
                    disabled={blocked}
                    onClick={() => go(step - 1)}
                  >
                    {t("Previous", "နောက်သို့")}
                  </button>
                )}
                {step < 4 && (
                  <button disabled={blocked} onClick={() => go(step + 1)}>
                    {step === 3 ? t("See results") : t("Next", "ရှေ့သို့")} →
                  </button>
                )}
              </div>
            </article>
            <aside aria-live="polite">
              <h3>{t("Your month")}</h3>
              {blocked ? (
                <p>{t("Check the highlighted values.")}</p>
              ) : (
                <>
                  {[
                    [t("Produced"), fmt(a.q) + " kg"],
                    [t("Sold"), fmt(a.sales) + " kg"],
                    [t("Unsold"), fmt(a.inventory) + " kg"],
                    [t("Cost per kg meeting quality"), money(a.unit)],
                    [t("Running costs"), money(a.opex)],
                    [t("Sales income"), money(a.revenue)],
                    [t("Estimated balance"), money(a.surplus)],
                  ].map(([name, value]) => (
                    <div key={name}>
                      {name}
                      <b>{value}</b>
                    </div>
                  ))}
                  {step >= 3 && compare && (
                    <div>
                      {t("Alternative balance")}
                      <b>{money(b.surplus)}</b>
                    </div>
                  )}
                </>
              )}
              <button
                className="outline"
                onClick={() => {
                  set(marketDefaults[market], initial);

                  setParams({});
                  edit({});
                }}
              >
                {t("Reset example")}
              </button>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
