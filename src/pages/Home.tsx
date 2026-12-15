import { useLabels } from "../i18n/translate";
import { Link } from "react-router-dom";
import {
  Calculator,
  ArrowRight,
  CirclePlay,
  Droplets,
  ChartNoAxesCombined,
  Settings2,
  Leaf,
  Scale,
  HandCoins,
} from "lucide-react";
import { projectConfig as c } from "../data/projectConfig";
import { DocumentaryImage } from "../components/DocumentaryImage";
import { useLab } from "../components/common/UI";
import { useCurrency } from "../lib/currency";
import { calculate, fmt } from "../lib/economics";
import { useText, disclosure, disclosureMY } from "../data/language";
import { Directory } from "./Documentary";
export function Paths({ guide = false }: { guide?: boolean }) {
  const t = useText();
  const options = [
    [
      "/lab",
      "Understand my production costs.",
      "ထုတ်လုပ်စရိတ်ကို တွက်ကြည့်မည်။",
      "Start with monthly output. Add water, energy, materials and pay for work to see the cost of each kilogram.",
      "တစ်လအတွက် ထုတ်လုပ်မှုပမာဏ၊ ရေ၊ စွမ်းအင်၊ ကုန်ကြမ်းနှင့် လုပ်အားခတို့ကို ဖြည့်ပြီး တစ်ကီလိုကုန်ကျစရိတ်ကို ကြည့်ပါ။",
    ],
    [
      "/lab?step=4",
      "Evaluate an equipment upgrade.",
      "စက်ပစ္စည်းအသစ်အတွက် တွက်ကြည့်မည်။",
      "Enter purchase, installation and upkeep costs. Compare the monthly change with the money needed up front.",
      "စက်ဝယ်ယူခ၊ တပ်ဆင်ခနှင့် ထိန်းသိမ်းခများကို ဖြည့်ပြီး လစဉ်ပြောင်းလဲမှုကို ကနဦးကုန်ကျငွေနှင့် ယှဉ်ကြည့်ပါ။",
    ],
    [
      "/lab?step=3",
      "Understand market demand.",
      "ဈေးကွက်ဝယ်လိုအားကို လေ့လာမည်။",
      "Try a smaller order or a different selling price. Check sales and see how much cloth could remain unsold.",
      "အမှာစာနည်းချိန်နှင့် ရောင်းဈေးပြောင်းချိန်တွင် မရောင်းရသေးသော အထည်ပမာဏကို ကြည့်ပါ။",
    ],
    [
      "/adoption",
      "Explore sustainable production.",
      "ရေရှည်တည်တံ့သော ထုတ်လုပ်မှုကို လေ့လာမည်။",
      "Compare ways to save water and heat. Weigh equipment costs, skills and care for the finished cloth.",
      "ရေနှင့်အပူ ချွေတာနည်းများကို နှိုင်းယှဉ်ပြီး စက်ပစ္စည်းစရိတ်၊ ကျွမ်းကျင်မှုနှင့် အရည်အသွေးကို ထည့်စဉ်းစားပါ။",
    ],
  ];
  return (
    <div className="paths">
      {options.map(([url, en, my, desc, mm], i) => {
        const Icon = [Calculator, Settings2, ChartNoAxesCombined, Leaf][i];
        return (
          <Link key={url} to={url}>
            <Icon size={29} strokeWidth={1.6} />
            <div>
              <h3>
                {t(
                  guide
                    ? [
                        "Calculate production costs.",
                        "Evaluate an equipment investment.",
                        "Explore sales and demand.",
                        "Compare resource-saving options.",
                      ][i]
                    : en,
                  my,
                )}
              </h3>
              <p>{t(desc, mm)}</p>
            </div>
            <ArrowRight size={21} />
          </Link>
        );
      })}
    </div>
  );
}
function Example() {
  const tr = useLabels();
  const { m, market } = useLab(),
    r = calculate(m),
    { money } = useCurrency(),
    t = useText();
  return (
    <section>
      <small>{t("A practical example")}</small>
      <h2>{t("A month of production")}</h2>
      <p>
        {t(
          "The starting values are hypothetical. These estimates use your current calculator inputs for",
        )}{" "}
        {tr(market)}.
      </p>
      <div className="totals">
        {[
          [t("Gross output"), fmt(r.a.q) + " kg"],
          [t("Water use"), fmt(r.a.water) + " m³"],
          [t("Running costs"), money(r.a.opex)],
          [t("Possible monthly benefit"), money(r.gain)],
          [
            t("Time to recover equipment cost"),
            r.payback
              ? fmt(r.payback) + t(" months", " လ")
              : t("Not applicable"),
          ],
        ].map(([name, v]) => (
          <div key={name}>
            {tr(name)}
            <b>{tr(v)}</b>
          </div>
        ))}
      </div>
      <p>
        {t(
          "The first three figures describe current production. The last two compare it with an alternative.",
        )}
      </p>
      <Link className="btn" to="/lab?mode=advanced">
        {t("Open the complete model")} <ArrowRight size={18} />
      </Link>
    </section>
  );
}
export default function Home() {
  const tr = useLabels();
  const t = useText();
  return (
    <>
      <div className="opening">
        <div className="wrap lead">
          <div>
            <small>{t("The Nexus Initiative  /  Project 02")}</small>
            <h1>
              {t("Every thread")}
              <br />
              {t("has a livelihood")}
              <br />
              <em>{t("behind it.")}</em>
            </h1>
            <p>
              {t(
                "Exploring how sustainable engineering can support the economic resilience of Myanmar's weavers and small textile enterprises.",
              )}
            </p>
            <div className="actions">
              <Link className="btn" to="/lab">
                {t("Explore Production Costs")} <ArrowRight size={19} />
              </Link>
              <Link className="btn outline" to="/research">
                {t("Discover the Research")}
              </Link>
            </div>
            <Link className="watch" to="/overview">
              <CirclePlay size={21} />
              {t("60-Second Guided Overview")}
            </Link>
          </div>
          <DocumentaryImage priority id="hand-weaving-in-myanmar" />
        </div>
      </div>
      <div className="wrap">
        <section className="feature people">
          <DocumentaryImage id="weaving-inle-4" />
          <div>
            <small>{t("Life at the loom")}</small>
            <h2>{t("The people behind the production.")}</h2>
            <p>
              {t(
                "Behind every piece of woven cloth are decisions about materials, time, energy, quality, and income. Nexus Economics explores how engineering and economic analysis could support these decisions.",
              )}
            </p>
            <Link className="watch" to="/stories">
              {t("Stories from the Loom")} <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <section>
          <small>{t("For weavers & enterprises")}</small>
          <h2>{t("What would you like to explore?")}</h2>
          <Paths />
        </section>
        <section>
          <small>{t("Our approach")}</small>
          <h2>{t("Better decisions, not just better technology.")}</h2>
          <div className="principles">
            {[
              t("Use resources wisely."),
              t("Understand production costs."),
              t("Protect textile quality."),
              t("Investigate economic resilience."),
            ].map((v, i) => {
              const Icon = [Droplets, Calculator, Scale, HandCoins][i];
              return (
                <div key={v}>
                  <Icon />
                  {tr(v)}
                </div>
              );
            })}
          </div>
        </section>
        <section>
          <small>{t("From process to livelihood")}</small>
          <div className="chain">
            {[
              t("Traditional craftsmanship"),
              t("Production decisions"),
              t("Resource efficiency", "အရင်းအမြစ် ချွေတာမှု"),
              t("Economic feasibility"),
              t("Potential livelihood resilience"),
            ].map((v, i) => (
              <span key={v}>
                {i > 0 && <ArrowRight size={18} />} {tr(v)}
              </span>
            ))}
          </div>
          <p>
            {t(
              "Livelihood resilience is a research objective. These connections still need testing with weavers.",
            )}
          </p>
        </section>
        <Example />
        <section>
          <small>{t("Two projects, one purpose")}</small>
          <div className="projects">
            <div>
              <small>{tr("Project 01")}</small>
              <h2>Cotton Nexus</h2>
              <p>
                {t(
                  "Understanding the science of sustainable textile production.",
                )}
              </p>
              <a href={c.cottonNexusUrl}>{t("Visit Cotton Nexus")} →</a>
            </div>
            <div>
              <small>{tr("Project 02")}</small>
              <h2>Nexus Economics</h2>
              <p>
                {t(
                  "Understanding the economic and operational conditions that could make sustainable production accessible.",
                )}
              </p>
              <Link to="/demo">{t("Try the guided demonstration")} →</Link>
            </div>
          </div>
        </section>
        <section>
          <small>{t("Research transparency")}</small>
          <h2>{t("Built around people. Grounded in evidence.")}</h2>
          <p>{t(disclosure, disclosureMY)}</p>
          <Directory short />
        </section>
      </div>
    </>
  );
}
