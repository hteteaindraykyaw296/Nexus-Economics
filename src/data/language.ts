import dictionary from "../i18n/my.json";
import { createContext, useContext } from "react";
export const Language = createContext(false);
export function useText() {
  const my = useContext(Language);
  function text(key: keyof typeof dictionary): string;
  function text(english: string, burmese: string): string;
  function text(english: string, burmese?: string) {
    return my
      ? (burmese ?? dictionary[english as keyof typeof dictionary])
      : english;
  }
  return text;
}
export const disclosure =
  "This independent prototype is designed to explore how engineering and economic analysis might support small textile enterprises. Its usability, industrial applicability, and community benefits require further validation with relevant stakeholders.";
export const disclosureMY =
  "ဤလွတ်လပ်သော စမ်းသပ်ပုံစံသည် အသေးစား အထည်လုပ်ငန်းများကို အင်ဂျင်နီယာနှင့် စီးပွားရေး ဆန်းစစ်ချက်များက မည်သို့ကူညီနိုင်မည်ကို လေ့လာရန် ဖြစ်သည်။ အသုံးပြုရလွယ်ကူမှု၊ လုပ်ငန်းခွင်တွင် အသုံးချနိုင်မှုနှင့် လူမှုအသိုင်းအဝိုင်းအတွက် အကျိုးကျေးဇူးများကို သက်ဆိုင်သူများနှင့် ထပ်မံစမ်းသပ်ရန် လိုအပ်သည်။";
export const researchLinks = [
  ["/research", "Research question", "သုတေသန မေးခွန်း"],
  ["/overview", "60-Second Overview", "စက္ကန့် ၆၀ မိတ်ဆက်"],
  ["/demo", "Guided Demonstration", "လမ်းညွှန်ပြသချက်"],
  ["/process", "From Process to Profit", "ထုတ်လုပ်မှုမှ အမြတ်သို့"],
  ["/risk", "Advanced Analysis", "အသေးစိတ် ဆန်းစစ်ချက်"],
  ["/adoption", "Industrial Adoption", "နည်းပညာ အသုံးချမှု"],
  ["/evidence?section=method", "Research Methodology", "သုတေသန နည်းလမ်း"],
  ["/evidence?section=register", "Evidence Register", "အထောက်အထား မှတ်တမ်း"],
  ["/evidence", "Research limitations", "သုတေသန ကန့်သတ်ချက်များ"],
  ["/stories", "Stories from the Loom", "ရက်ကန်းစင်မှ မှတ်တမ်းများ"],
  ["/credits", "Photo Credits", "ဓာတ်ပုံ ရင်းမြစ်များ"],
  ["/brief", "Research Brief", "သုတေသန အကျဉ်းချုပ်"],
];
export const currencyMY = { MMK: "မြန်မာကျပ်", THB: "ထိုင်းဘတ်", USD: "အမေရိကန်ဒေါ်လာ" };
