export const currencies = {
  MMK: "Myanmar Kyat",
  THB: "Thai Baht",
  USD: "US Dollar",
};
export type Currency = keyof typeof currencies;
export type Rate = {
  currency: Currency;
  rate: number;
  type: string;
  date: string;
  source: string;
};
const cbm = {
  currency: "MMK" as const,
  date: "2026-12-10",
  source: "https://cbm.gov.mm/foreign-exchange-market",
};
export const rates: Rate[] = [
  { ...cbm, rate: 3697.1, type: "CBM bank-customer" },
  { ...cbm, rate: 2100, type: "CBM reference" },
  { ...cbm, rate: 3506.2, type: "CBM interbank" },
  {
    currency: "THB",
    rate: 34.068,
    type: "Bank of Thailand reference",
    date: "2026-12-14",
    source:
      "https://app.bot.or.th/BTWS_STAT/statistics/BOTWEBSTAT.aspx?language=ENG&reportID=123&secureweb=Symphony",
  },
  { currency: "USD", rate: 1, type: "Model currency", date: "", source: "" },
];
export const defaults = { MMK: rates[0], THB: rates[3], USD: rates[4] };
