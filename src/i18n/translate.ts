import { useContext } from "react";
import { Language } from "../data/language";
import dictionary from "./my.json";

const catalog: Record<string, string> = dictionary;
export type Label = keyof typeof dictionary;
export function translate(text: string): string {
  const key = text.trim().replace(/\s+/g, " ");
  if (Object.hasOwn(catalog, key))
    return text.replace(text.trim(), () => catalog[key]);
  const currency = key.match(/\b(MMK|THB)\b/)?.[0];
  if (currency) {
    const canonical = key.replace(currency, "USD");
    if (Object.hasOwn(catalog, canonical))
      return catalog[canonical].replace("USD", currency);
  }
  if (/^(baseline|intervention)\.\w+$/.test(key))
    return key.split(".").map(translate).join(" · ");
  if (key.endsWith(" stress test"))
    return translate(key.slice(0, -12)) + " " + catalog["stress test"];
  return text.replace(/\b(months?|years?|mo)\b/g, (k) => catalog[k]);
}
export function useLabels() {
  const my = useContext(Language);
  function label<T>(v: T): T extends string ? string : T {
    return (my && typeof v === "string" ? translate(v) : v) as T extends string
      ? string
      : T;
  }
  return label;
}
