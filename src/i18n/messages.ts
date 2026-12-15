export const messages = {
  math: ["Your Math", "ကိုယ်တိုင်တွက်ကြည့်ရန်"],
  choose: ["Choose Your Currency", "အသုံးပြုမည့် ငွေကြေးအမျိုးအစား ရွေးချယ်ပါ"],
  convert: ["Currency Exchange Simulator", "ငွေကြေးလဲလှယ်မှု တွက်ချက်ခြင်း"],
  impact: [
    "How Do Exchange Rates Affect Production Costs?",
    "ငွေလဲနှုန်းပြောင်းလဲမှုက ထုတ်လုပ်မှုကုန်ကျစရိတ်အပေါ် မည်သို့ သက်ရောက်သနည်း။",
  ],
  how: ["How Is This Calculated?", "မည်သို့ တွက်ချက်ထားသနည်း။"],
  reset: ["Reset Simulation", "မူလတန်ဖိုးများ ပြန်ထားရန်"],
  invalid: [
    "Enter a nonnegative amount and positive rates within limits.",
    "ငွေပမာဏ သုညနှင့်အထက်၊ ငွေလဲနှုန်း သုညထက်ကြီးပြီး သတ်မှတ်ချက်အတွင်း ထည့်ပါ။",
  ],
  apply: [
    "Apply Exchange Rate Scenario to Feasibility Lab",
    "ငွေလဲနှုန်း အခြေအနေကို တွက်ချက်ခန်းတွင် သုံးရန်",
  ],
  result: [
    "Estimated monthly production cost is {amount}.",
    "ခန့်မှန်းလစဉ် ထုတ်လုပ်မှုကုန်ကျစရိတ်မှာ {amount} ဖြစ်ပါသည်။",
  ],
  before: ["Original expenditure", "မူလကုန်ကျငွေ"],
  after: ["Adjusted expenditure", "ပြောင်းလဲပြီး ကုန်ကျငွေ"],
} as const;
export function message(
  key: keyof typeof messages,
  my: boolean,
  values: Record<string, string> = {},
) {
  return messages[key][Number(my)].replace(/\{(\w+)\}/g, (_, k) => {
    if (!(k in values)) throw Error(k);
    return values[k];
  });
}
