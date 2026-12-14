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
    t("Production", "ထုတ်လုပ်မှု"),
    t("Costs", "စရိတ်"),
    t("Sales", "အရောင်း"),
    t("Alternative", "အခြားနည်း"),
    t("Results", "ရလဒ်"),
  ];
  const questions = [
    t("How much textile do you produce?", "အထည် ဘယ်လောက် ထုတ်လုပ်ပါသလဲ။"),
    t(
      "How much do your materials and resources cost?",
      "ကုန်ကြမ်းနှင့် အရင်းအမြစ်အတွက် ဘယ်လောက် ကုန်ကျပါသလဲ။",
    ),
    t("How much can you sell?", "ဘယ်လောက် ရောင်းနိုင်ပါသလဲ။"),
    t(
      "Would you like to compare an alternative?",
      "အခြားနည်းလမ်းနှင့် ယှဉ်ကြည့်လိုပါသလား။",
    ),
    t("Understand the results", "ရလဒ်များကို နားလည်ရန်"),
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
        <Link className={advanced ? "" : "chosen"} to="/lab">
          {t("Simple Mode", "ရိုးရှင်းသော ပုံစံ")}
        </Link>
        <Link className={advanced ? "chosen" : ""} to="/lab?mode=advanced">
          {t("Advanced Research Mode", "အသေးစိတ် သုတေသနပုံစံ")}
        </Link>
      </div>
      {advanced ? (
        <div lang="en">
          <Suspense fallback={<p>Loading…</p>}>
            <Advanced />
          </Suspense>
        </div>
      ) : (
        <div className="basic">
          <h1>{t("Production cost calculator", "ထုတ်လုပ်စရိတ် တွက်စက်")}</h1>
          <p>
            {t(
              "Start with an example or enter your own figures. The defaults are hypothetical. Your entries stay in this browser.",
              "နမူနာကိန်းဂဏန်းများကို မိမိအချက်အလက်များဖြင့် အစားထိုးနိုင်ပါသည်။ မူလတန်ဖိုးများသည် ယူဆချက်များဖြစ်ပြီး ဖြည့်ထားသမျှ ဤဘရောက်ဇာထဲမှာသာ ရှိပါသည်။",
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
                {t("Step", "အဆင့်")} {step + 1} / 5
              </small>
              <h2>{questions[step]}</h2>
              {step === 0 && (
                <label>
                  {t("Production plan", "ထုတ်လုပ်မည့်ပုံစံ")}
                  <select
                    value={m.strategy}
                    onChange={(e) => set({ ...m, strategy: +e.target.value })}
                  >
                    <option value={0}>
                      {t("Use my planned amount", "စီစဉ်ထားသည့် ပမာဏ")}
                    </option>
                    <option value={1}>
                      {t("Use full capacity", "အများဆုံး ထုတ်မည်")}
                    </option>
                    <option value={2}>
                      {t("Match expected demand", "ဝယ်လိုအားနှင့် ချိန်ညှိမည်")}
                    </option>
                  </select>
                </label>
              )}
              {step === 1 && (
                <p>
                  {t(
                    "Use zero for anything you do not use. Count each cost once.",
                    "မသုံးသော ပစ္စည်းအတွက် ၀ ထည့်ပါ။ တူညီသည့်စရိတ်ကို နှစ်ကြိမ် မထည့်ပါနှင့်။",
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
                      {
                        [
                          t("Weak", "နည်း"),
                          t("Base", "ပုံမှန်"),
                          t("Strong", "များ"),
                        ][i]
                      }{" "}
                      {v}%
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
                  {t(
                    "Compare equipment and resource use",
                    "စက်နှင့် အရင်းအမြစ်သုံးစွဲမှုကို နှိုင်းယှဉ်မည်",
                  )}
                </label>
              )}
              {active.map((k) => {
                const [en, my, hint, mm] = simpleFields[k]!,
                  unit = fields[k][1],
                  cash = unit.includes("USD");
                return (
                  <label key={k}>
                    {t(en, my)} · {unit.replace("USD", currency)}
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
                      "နမူနာ သို့မဟုတ် သင်ဖြည့်ထားသော အချက်များမှ တွက်ချက်မှု",
                    )}{" "}
                    · {market} · {currency}
                  </p>
                  <p>
                    {t(
                      "All production costs count this month, including unsold cloth. The balance is before tax and financing.",
                      "မရောင်းရသေးသော အထည်စရိတ်အပါအဝင် ယခုလထုတ်လုပ်စရိတ် အားလုံးကို ထည့်တွက်ထားသည်။ အခွန်နှင့် ငွေကြေးစရိတ် မနုတ်ရသေးပါ။",
                    )}
                  </p>
                  {compare && (
                    <>
                      <h3>
                        {t("If you change the process", "နည်းလမ်းပြောင်းလျှင်")}
                      </h3>
                      <dl>
                        {[
                          [
                            t("Monthly running cost savings", "လစဉ် လျော့မည့်စရိတ်"),
                            money(a.opex - b.opex),
                          ],
                          [
                            t("Change in monthly balance", "လစဉ်လက်ကျန် ပြောင်းလဲမှု"),
                            money(gain),
                          ],
                          [
                            t("Time to recover equipment cost", "အရင်းကျေချိန်"),
                            payback
                              ? fmt(payback) + t(" months", " လ")
                              : t("No payback estimate", "မတွက်နိုင်ပါ"),
                          ],
                          [
                            t(
                              "Annual benefit compared with investment cost",
                              "ရင်းနှီးငွေနှင့် တစ်နှစ်အကျိုးငွေ အချိုး",
                            ),
                            roi === null ? "—" : fmt(roi) + "%",
                          ],
                          [
                            t(
                              "Estimated value of future benefits after equipment cost",
                              "စက်ဖိုးနုတ်ပြီး အနာဂတ်အကျိုးငွေ၏ လက်ရှိတန်ဖိုး",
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
                        {t("Future benefits use", "အနာဂတ်အကျိုးငွေအတွက်")} {m.years}{" "}
                        {t(
                          "years at an annual discount rate of",
                          "နှစ်၊ တစ်နှစ်လျှင်",
                        )}{" "}
                        {m.discount}%.{" "}
                        {t(
                          "You can change both in Advanced Research Mode.",
                          "အသေးစိတ် သုတေသနပုံစံတွင် ပြောင်းနိုင်ပါသည်။",
                        )}
                      </p>
                      {m.newDefect > m.limit && (
                        <p>
                          {t(
                            "The alternative exceeds your quality limit.",
                            "အခြားနည်းလမ်းသည် အရည်အသွေး သတ်မှတ်ချက် မမီပါ။",
                          )}
                        </p>
                      )}
                    </>
                  )}
                  <h3>{t("What could change?", "ဘယ်အချက်များ ပြောင်းလဲနိုင်သလဲ။")}</h3>
                  <p>
                    {t(
                      "Orders, energy prices and repairs can change the result. Check the figures against your records and test cloth quality before making a commitment.",
                      "အမှာစာ၊ စွမ်းအင်ဈေးနှင့် ပြင်ဆင်စရိတ်အလိုက် ရလဒ် ပြောင်းနိုင်သည်။ မဆုံးဖြတ်မီ မှတ်တမ်းများဖြင့် စစ်ဆေးပြီး အထည်အရည်အသွေးကို စမ်းသပ်ပါ။",
                    )}
                  </p>
                  <button onClick={() => window.print()}>
                    {t("Print results", "ရလဒ် ပုံနှိပ်ရန်")}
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
                    {step === 3
                      ? t("See results", "ရလဒ်ကြည့်ရန်")
                      : t("Next", "ရှေ့သို့")}{" "}
                    →
                  </button>
                )}
              </div>
            </article>
            <aside aria-live="polite">
              <h3>{t("Your month", "တစ်လတာ ခန့်မှန်းချက်")}</h3>
              {blocked ? (
                <p>
                  {t(
                    "Check the highlighted values.",
                    "ပြထားသော တန်ဖိုးများကို စစ်ဆေးပါ။",
                  )}
                </p>
              ) : (
                <>
                  {[
                    [t("Produced", "ထုတ်လုပ်မှု"), fmt(a.q) + " kg"],
                    [t("Sold", "ရောင်းပြီး"), fmt(a.sales) + " kg"],
                    [t("Unsold", "လက်ကျန်"), fmt(a.inventory) + " kg"],
                    [
                      t("Cost per kg meeting quality", "အရည်အသွေးမီ တစ်ကီလိုစရိတ်"),
                      money(a.unit),
                    ],
                    [t("Running costs", "လည်ပတ်စရိတ်"), money(a.opex)],
                    [t("Sales income", "ရောင်းရငွေ"), money(a.revenue)],
                    [t("Estimated balance", "ခန့်မှန်းလက်ကျန်"), money(a.surplus)],
                  ].map(([name, value]) => (
                    <div key={name}>
                      {name}
                      <b>{value}</b>
                    </div>
                  ))}
                  {step >= 3 && compare && (
                    <div>
                      {t("Alternative balance", "အခြားနည်းဖြင့် လက်ကျန်")}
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
                {t("Reset example", "နမူနာကို ပြန်သုံးရန်")}
              </button>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
