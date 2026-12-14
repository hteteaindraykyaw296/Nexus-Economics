import { Paths } from "./Home";
import { Link } from "react-router-dom";
import { DocumentaryImage } from "../components/DocumentaryImage";
import { useText } from "../data/language";
export default function Community() {
  const t = useText();
  return (
    <>
      <div className="feature">
        <div>
          <small>{t("A workshop guide", "လုပ်ငန်းခွင် လမ်းညွှန်")}</small>
          <h1>
            {t(
              "For Weavers & Small Enterprises",
              "ရက်ကန်းသမားများနှင့် အသေးစားလုပ်ငန်းများအတွက်",
            )}
          </h1>
          <p>
            {t(
              "Making production decisions can be complicated. This prototype provides simple ways to explore costs, resource use, demand, and investment possibilities.",
              "ထုတ်လုပ်မှုအတွက် ဆုံးဖြတ်ရာတွင် စဉ်းစားစရာ များပါသည်။ စရိတ်၊ အရင်းအမြစ် သုံးစွဲမှု၊ ဝယ်လိုအားနှင့် ရင်းနှီးမြှုပ်နှံနိုင်ခြေတို့ကို ဤနေရာတွင် လွယ်ကူစွာ လေ့လာနိုင်ပါသည်။",
            )}
          </p>
          <Link className="btn" to="/lab">
            {t("Start with an example", "နမူနာဖြင့် စတင်ရန်")} →
          </Link>
        </div>
        <DocumentaryImage id="weaving-inle-1" priority />
      </div>
      <section>
        <Paths guide />
        <p>
          {t(
            "No account or business details required. Your figures stay in this browser until you reload or close the page. Export a file if you want to keep a copy.",
            "အကောင့်နှင့် လုပ်ငန်းအချက်အလက် မလိုပါ။ စာမျက်နှာကို ပိတ်သည်အထိ သို့မဟုတ် ပြန်ဖွင့်သည်အထိသာ အချက်အလက်များကို ဤဘရောက်ဇာတွင် ထားရှိပါသည်။ သိမ်းလိုပါက ဖိုင်ကို ဒေါင်းလုဒ်လုပ်ပါ။",
          )}
        </p>
      </section>
      <section>
        <small>{t("Questions to discuss", "ဆွေးနွေးရန် မေးခွန်းများ")}</small>
        <h2>
          {t(
            "What would change in your workshop?",
            "လုပ်ငန်းခွင်မှာ ဘာတွေ ပြောင်းလဲနိုင်သလဲ။",
          )}
        </h2>
        <p>
          {t(
            "Lower labour spending can mean fewer paid hours. Ask whether a new tool eases repetitive work, changes income or makes room for other skilled tasks.",
            "လုပ်အားခစရိတ် လျော့ခြင်းက အခကြေးငွေရသည့် အလုပ်ချိန် လျော့ခြင်းလည်း ဖြစ်နိုင်သည်။ ကိရိယာအသစ်က ထပ်ခါတလဲလဲလုပ်ရသော အလုပ်ကို သက်သာစေသလား၊ ဝင်ငွေကို ပြောင်းလဲစေသလား စဉ်းစားပါ။",
          )}
        </p>
        <ul>
          {[
            t(
              "Who could teach the new skills and maintain the equipment? How long might repairs stop production?",
              "မည်သူက သင်ပေးနိုင်ပြီး စက်ကို ပြင်ဆင်ပေးနိုင်သလဲ။ ပြင်ချိန်မှာ ထုတ်လုပ်မှု ဘယ်လောက်ကြာ ရပ်ရမလဲ။",
            ),
            t(
              "Could water savings affect colour, feel or traditional patterns? Test a small batch first.",
              "ရေချွေတာလျှင် အရောင်၊ အသားနှင့် ရိုးရာအဆင် ပြောင်းနိုင်သလား။ အနည်းငယ် အရင်စမ်းကြည့်ပါ။",
            ),
            t(
              "If orders fall, could unsold stock or an equipment payment put pressure on the workshop? Could shared equipment help?",
              "အမှာစာနည်းချိန်မှာ လက်ကျန်အထည်နှင့် စက်ဖိုးကြောင့် ငွေကြေးအခက်အခဲ ရှိနိုင်သလား။ စက်ကို မျှသုံးလို့ ရနိုင်သလား။",
            ),
          ].map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <Link to="/stories">
          {t("Stories from the Loom", "ရက်ကန်းစင်မှ မှတ်တမ်းများ")} →
        </Link>
      </section>
    </>
  );
}
