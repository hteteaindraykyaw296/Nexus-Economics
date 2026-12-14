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
  const { m, market } = useLab(),
    r = calculate(m),
    { money } = useCurrency(),
    t = useText();
  return (
    <section>
      <small>{t("A practical example", "တွက်ချက်မှု နမူနာ")}</small>
      <h2>{t("A month of production", "တစ်လတာ ထုတ်လုပ်မှု")}</h2>
      <p>
        {t(
          "The starting values are hypothetical. These estimates use your current calculator inputs for",
          "မူလကိန်းဂဏန်းများသည် နမူနာများသာ ဖြစ်ပါသည်။ လက်ရှိထည့်သွင်းထားသော အချက်များဖြင့် တွက်ထားပါသည်။",
        )}{" "}
        {market}.
      </p>
      <div className="totals">
        {[
          [t("Gross output", "ထုတ်လုပ်မှုပမာဏ"), fmt(r.a.q) + " kg"],
          [t("Water use", "ရေသုံးစွဲမှု"), fmt(r.a.water) + " m³"],
          [t("Running costs", "လည်ပတ်စရိတ်"), money(r.a.opex)],
          [t("Possible monthly benefit", "လစဉ် အကျိုးငွေ"), money(r.gain)],
          [
            t("Time to recover equipment cost", "အရင်းကျေချိန်"),
            r.payback
              ? fmt(r.payback) + t(" months", " လ")
              : t("Not applicable", "မသက်ဆိုင်ပါ"),
          ],
        ].map(([name, v]) => (
          <div key={name}>
            {name}
            <b>{v}</b>
          </div>
        ))}
      </div>
      <p>
        {t(
          "The first three figures describe current production. The last two compare it with an alternative.",
          "ပထမ ကိန်းဂဏန်းသုံးခုမှာ လက်ရှိထုတ်လုပ်မှုအတွက် ဖြစ်သည်။ နောက်နှစ်ခုမှာ အခြားနည်းနှင့် နှိုင်းယှဉ်ထားသည်။",
        )}
      </p>
      <Link className="btn" to="/lab?mode=advanced">
        {t("Open the complete model", "အသေးစိတ် တွက်ချက်ရန်")}{" "}
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}
export default function Home() {
  const t = useText();
  return (
    <>
      <div className="opening">
        <div className="wrap lead">
          <div>
            <small>
              {t(
                "The Nexus Initiative  /  Project 02",
                "The Nexus Initiative / စီမံကိန်း ၀၂",
              )}
            </small>
            <h1>
              {t("Every thread", "ချည်မျှင်တိုင်း၏")}
              <br />
              {t("has a livelihood", "နောက်ကွယ်မှာ")}
              <br />
              <em>{t("behind it.", "အသက်မွေးဝမ်းကျောင်း ရှိတယ်။")}</em>
            </h1>
            <p>
              {t(
                "Exploring how sustainable engineering can support the economic resilience of Myanmar's weavers and small textile enterprises.",
                "မြန်မာနိုင်ငံရှိ ရက်ကန်းသမားများနှင့် အသေးစားအထည်လုပ်ငန်းများ စီးပွားရေးအခက်အခဲများကို ကြံ့ကြံ့ခံနိုင်ရန် ရေရှည်တည်တံ့သော အင်ဂျင်နီယာနည်းပညာက မည်သို့ အထောက်အကူပြုနိုင်သည်ကို လေ့လာပါသည်။",
              )}
            </p>
            <div className="actions">
              <Link className="btn" to="/lab">
                {t("Explore Production Costs", "ထုတ်လုပ်စရိတ် တွက်ကြည့်ရန်")}{" "}
                <ArrowRight size={19} />
              </Link>
              <Link className="btn outline" to="/research">
                {t("Discover the Research", "သုတေသနကို ကြည့်ရန်")}
              </Link>
            </div>
            <Link className="watch" to="/overview">
              <CirclePlay size={21} />
              {t("60-Second Guided Overview", "စက္ကန့် ၆၀ မိတ်ဆက်")}
            </Link>
          </div>
          <DocumentaryImage priority id="hand-weaving-in-myanmar" />
        </div>
      </div>
      <div className="wrap">
        <section className="feature people">
          <DocumentaryImage id="weaving-inle-4" />
          <div>
            <small>{t("Life at the loom", "ရက်ကန်းစင်ဘေးက ဘဝ")}</small>
            <h2>{t("The people behind the production.", "အထည်ထုတ်လုပ်သူများ")}</h2>
            <p>
              {t(
                "Behind every piece of woven cloth are decisions about materials, time, energy, quality, and income. Nexus Economics explores how engineering and economic analysis could support these decisions.",
                "ရက်လုပ်ထားသော အထည်တိုင်းအတွက် ကုန်ကြမ်း၊ အချိန်၊ စွမ်းအင်၊ အရည်အသွေးနှင့် ဝင်ငွေတို့ကို ချိန်ဆဆုံးဖြတ်ရသည်။ ထိုဆုံးဖြတ်ချက်များအတွက် အင်ဂျင်နီယာနှင့် စီးပွားရေး ဆန်းစစ်မှုကို အသုံးချနိုင်ပုံကို လေ့လာထားပါသည်။",
              )}
            </p>
            <Link className="watch" to="/stories">
              {t("Stories from the Loom", "ရက်ကန်းစင်မှ မှတ်တမ်းများ")}{" "}
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <section>
          <small>
            {t("For weavers & enterprises", "ရက်ကန်းသမားများနှင့် လုပ်ငန်းရှင်များအတွက်")}
          </small>
          <h2>{t("What would you like to explore?", "ဘာကို လေ့လာချင်ပါသလဲ။")}</h2>
          <Paths />
        </section>
        <section>
          <small>{t("Our approach", "ကျွန်ုပ်တို့၏ ချဉ်းကပ်ပုံ")}</small>
          <h2>
            {t(
              "Better decisions, not just better technology.",
              "နည်းပညာနှင့်အတူ ဆုံးဖြတ်ချက်များလည်း ပိုကောင်းလာစေရန်",
            )}
          </h2>
          <div className="principles">
            {[
              t("Use resources wisely.", "အရင်းအမြစ်များကို ချွေတာပါ။"),
              t("Understand production costs.", "ထုတ်လုပ်စရိတ်ကို နားလည်ပါ။"),
              t("Protect textile quality.", "အထည်အရည်အသွေးကို ထိန်းပါ။"),
              t("Investigate economic resilience.", "စီးပွားရေး ခံနိုင်ရည်ကို လေ့လာပါ။"),
            ].map((v, i) => {
              const Icon = [Droplets, Calculator, Scale, HandCoins][i];
              return (
                <div key={v}>
                  <Icon />
                  {v}
                </div>
              );
            })}
          </div>
        </section>
        <section>
          <small>
            {t("From process to livelihood", "ထုတ်လုပ်မှုမှ အသက်မွေးဝမ်းကျောင်းသို့")}
          </small>
          <div className="chain">
            {[
              t("Traditional craftsmanship", "ရိုးရာလက်မှုပညာ"),
              t("Production decisions", "ထုတ်လုပ်မှု ဆုံးဖြတ်ချက်"),
              t("Resource efficiency", "အရင်းအမြစ် ချွေတာမှု"),
              t("Economic feasibility", "စီးပွားရေး ဖြစ်နိုင်ခြေ"),
              t(
                "Potential livelihood resilience",
                "အသက်မွေးဝမ်းကျောင်း တည်ငြိမ်နိုင်ခြေ",
              ),
            ].map((v, i) => (
              <span key={v}>
                {i > 0 && <ArrowRight size={18} />} {v}
              </span>
            ))}
          </div>
          <p>
            {t(
              "Livelihood resilience is a research objective. These connections still need testing with weavers.",
              "အသက်မွေးဝမ်းကျောင်း တည်ငြိမ်ရေးမှာ သုတေသနရည်မှန်းချက် ဖြစ်သည်။ ရက်ကန်းသမားများနှင့်အတူ ထပ်မံလေ့လာရန် လိုသည်။",
            )}
          </p>
        </section>
        <Example />
        <section>
          <small>
            {t("Two projects, one purpose", "ရည်ရွယ်ချက်တစ်ခု၊ စီမံကိန်းနှစ်ခု")}
          </small>
          <div className="projects">
            <div>
              <small>Project 01</small>
              <h2>Cotton Nexus</h2>
              <p>
                {t(
                  "Understanding the science of sustainable textile production.",
                  "ရေရှည်တည်တံ့သော အထည်ထုတ်လုပ်မှု၏ သိပ္ပံအခြေခံကို လေ့လာခြင်း။",
                )}
              </p>
              <a href={c.cottonNexusUrl}>
                {t("Visit Cotton Nexus", "Cotton Nexus ကို ကြည့်ရန်")} →
              </a>
            </div>
            <div>
              <small>Project 02</small>
              <h2>Nexus Economics</h2>
              <p>
                {t(
                  "Understanding the economic and operational conditions that could make sustainable production accessible.",
                  "ရေရှည်တည်တံ့သော ထုတ်လုပ်မှုကို လက်လှမ်းမီစေမည့် စီးပွားရေးနှင့် လုပ်ငန်းခွင်အခြေအနေများကို လေ့လာခြင်း။",
                )}
              </p>
              <Link to="/demo">
                {t("Try the guided demonstration", "လမ်းညွှန်ပြသချက်ကို စမ်းရန်")} →
              </Link>
            </div>
          </div>
        </section>
        <section>
          <small>{t("Research transparency", "သုတေသန ပွင့်လင်းမြင်သာမှု")}</small>
          <h2>
            {t(
              "Built around people. Grounded in evidence.",
              "လူကို ဗဟိုပြု၍ အထောက်အထားကို အခြေခံသည်။",
            )}
          </h2>
          <p>{t(disclosure, disclosureMY)}</p>
          <Directory short />
        </section>
      </div>
    </>
  );
}
