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
          <small>{t("A workshop guide")}</small>
          <h1>{t("For Weavers & Small Enterprises")}</h1>
          <p>
            {t(
              "Making production decisions can be complicated. This prototype provides simple ways to explore costs, resource use, demand, and investment possibilities.",
            )}
          </p>
          <Link className="btn" to="/lab">
            {t("Start with an example")} →
          </Link>
        </div>
        <DocumentaryImage id="weaving-inle-1" priority />
      </div>
      <section>
        <Paths guide />
        <p>
          {t(
            "No account or business details required. Your figures stay in this browser until you reload or close the page. Export a file if you want to keep a copy.",
          )}
        </p>
      </section>
      <section>
        <small>{t("Questions to discuss")}</small>
        <h2>{t("What would change in your workshop?")}</h2>
        <p>
          {t(
            "Lower labour spending can mean fewer paid hours. Ask whether a new tool eases repetitive work, changes income or makes room for other skilled tasks.",
          )}
        </p>
        <ul>
          {[
            t(
              "Who could teach the new skills and maintain the equipment? How long might repairs stop production?",
            ),
            t(
              "Could water savings affect colour, feel or traditional patterns? Test a small batch first.",
            ),
            t(
              "If orders fall, could unsold stock or an equipment payment put pressure on the workshop? Could shared equipment help?",
            ),
          ].map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <Link to="/stories">{t("Stories from the Loom")} →</Link>
      </section>
    </>
  );
}
