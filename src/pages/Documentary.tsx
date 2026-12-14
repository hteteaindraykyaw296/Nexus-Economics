import { Link } from "react-router-dom";
import { mediaCredits, videos } from "../data/mediaCredits";
import { DocumentaryImage } from "../components/DocumentaryImage";
import {
  disclosure,
  disclosureMY,
  useText,
  researchLinks,
} from "../data/language";
import { projectConfig as c, question } from "../data/projectConfig";
import { ArrowUpRight, ArrowRight } from "lucide-react";
export function Directory({ short = false }: { short?: boolean }) {
  const t = useText();
  return (
    <div className="directory">
      {researchLinks
        .filter((_, i) => !short || [0, 6, 7, 8, 10, 11].includes(i))
        .map(([url, en, my]) => (
          <Link key={url} to={url}>
            {t(en, my)}
            <ArrowRight size={18} />
          </Link>
        ))}
      {c.repositoryUrl ? (
        <a href={c.repositoryUrl}>
          GitHub <ArrowUpRight />
        </a>
      ) : (
        <span>{t("GitHub repository unavailable", "GitHub လင့်ခ် မရရှိသေးပါ")}</span>
      )}
    </div>
  );
}
export function Research() {
  const t = useText();
  return (
    <>
      <small>
        {t("The Nexus Initiative / Research question", "သုတေသန မေးခွန်း")}
      </small>
      <h1>{t("Our Research", "ကျွန်ုပ်တို့၏ သုတေသန")}</h1>
      <blockquote>
        {t(
          question,
          "မြန်မာနိုင်ငံရှိ အသေးစားနှင့် အလတ်စား အထည်လုပ်ငန်းများသည် ကုန်ပစ္စည်းအရည်အသွေးနှင့် ယှဉ်ပြိုင်နိုင်စွမ်းကို ထိန်းသိမ်းရင်း အရင်းအမြစ်ချွေတာသည့် နည်းပညာများကို မည်သည့် နည်းပညာ၊ စီးပွားရေးနှင့် လုပ်ငန်းလည်ပတ်မှု အခြေအနေများတွင် အသုံးပြုနိုင်မည်နည်း။",
        )}
      </blockquote>
      <p>{t(disclosure, disclosureMY)}</p>
      <Directory />
    </>
  );
}
export function Credits() {
  return (
    <>
      <small>Documentary archive</small>
      <h1>Photo Credits</h1>
      <p>
        Each photographer published their work on Wikimedia Commons under
        Creative Commons Attribution-ShareAlike 4.0 International. The resized
        copies retain that license. No photographer or person pictured is
        presented as a participant or endorser.
      </p>
      {mediaCredits.map((p) => (
        <section className="feature credit" key={p.id}>
          <DocumentaryImage id={p.id} details />
          <div>
            <h2>{p.title}</h2>
            <p>
              {p.photographer} · {p.date} · {p.location}
            </p>
            <p>
              {p.textileType}. {p.modifications}
            </p>
            <a href={p.sourceUrl}>Original on Wikimedia Commons</a> ·{" "}
            <a href={p.licenseUrl}>License terms</a>
          </div>
        </section>
      ))}
    </>
  );
}
export function Stories() {
  return (
    <>
      <div className="feature">
        <div>
          <small>Documentary references</small>
          <h1>Stories from the Loom</h1>
          <p>
            At Inle Lake, the photographs show cloth on the loom and colour
            reflected in the water. Look at the spacing of the threads, the
            reach of the tools and the position of the weaver’s hands.
          </p>
          <p>
            These images give context to questions about work and materials.
            They cannot tell us a workshop’s costs, earnings or environmental
            impact.
          </p>
          <Link to="/credits">View photo credits →</Link>
        </div>
        <DocumentaryImage id="traditional-textile-work" priority />
      </div>
      <section className="feature">
        <DocumentaryImage id="weaving-inle-4" />
        <div>
          <h2>What changes at the loom?</h2>
          <p>
            A change in thread or equipment can alter the feel of the work. Ask
            the weaver which adjustments preserve the pattern, how long setup
            takes and how they judge the finished cloth.
          </p>
        </div>
      </section>
      <h2>External video references</h2>
      <p>
        These supplied links are leads for further viewing. We could not verify
        the titles, publishers, publication dates, contents or reuse rights. No
        footage, quotations or interviews are used in the analysis.
      </p>
      {videos.map((id, i) => (
        <article className="reference" key={id}>
          <a href={"https://youtu.be/" + id} target="_blank" rel="noreferrer">
            Open video {i + 1} on YouTube ↗
          </a>{" "}
          · {id}
          <p>
            Verification pending. Viewing question ·{" "}
            {
              [
                "Which steps in production are shown?",
                "What can be seen of working time and tools?",
                "Which claims would require independent records?",
              ][i]
            }
          </p>
        </article>
      ))}
    </>
  );
}
