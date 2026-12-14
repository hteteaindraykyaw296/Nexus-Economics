import { useCurrency } from "../lib/currency";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FlaskConical,
  CirclePlay,
  ChartNoAxesCombined,
  Factory,
  ArrowRight,
  Droplets,
  Timer,
  Scale,
  ChartSpline,
  Building2,
  Sprout,
} from "lucide-react";
import Mill from "../components/layout/Mill";
import { projectConfig as c, question } from "../data/projectConfig";
import { Metrics, notice, Go } from "../components/common/UI";
import { useLab } from "../components/common/UI";
import { marketDefaults } from "../data/scenarios";
import { calculate, fmt } from "../lib/economics";
export default function Home() {
  const { money } = useCurrency();
  const { market } = useLab(),
    base = marketDefaults[market];
  const { a, b } = calculate(base);
  return (
    <>
      <div className="hero">
        <div className="wrap split">
          <div>
            <small>
              <i />
              The Nexus Initiative <span>/</span> Project 02
            </small>
            <h1>
              Can Sustainable
              <br />
              Engineering Also Be
              <br />
              <em>Good Economics?</em>
            </h1>
            <p>
              A Myanmar-centered techno-economic research prototype exploring
              sustainable textile production, industrial competitiveness, and
              regional market viability.
            </p>
            <div className="actions">
              <Link className="btn" to="/demo">
                <CirclePlay size={20} />
                Start Guided Demonstration
              </Link>
              <Link className="btn outline" to="/lab">
                <FlaskConical size={19} />
                Explore Feasibility Lab
              </Link>
            </div>
            <a className="visit" href={c.cottonNexusUrl}>
              Visit Cotton Nexus <ArrowUpRight size={16} />
            </a>
          </div>
          <Mill />
        </div>
      </div>
      <div className="ecosystem">
        <div className="wrap">
          <small className="center">
            <i />
            From Process to Market
            <i />
          </small>
          <div className="journey">
            <a href={c.cottonNexusUrl}>
              <Sprout />
              <b>Cotton Nexus</b>Scientific feasibility
            </a>
            <Link to="/lab">
              <ChartNoAxesCombined />
              <b>Nexus Economics</b>Economic feasibility
            </Link>
            <Link to="/market">
              <ChartSpline />
              <b>Market Intelligence</b>Demand and competitiveness
            </Link>
            <Link to="/adoption">
              <Factory />
              <b>Industrial Adoption</b>Implementation feasibility
            </Link>
          </div>
          <Link className="snapshot" to="/market">
            14 Dec 2026 · Textile Focus reports 71% global capacity utilization
            in the November ITMF survey. Explore regional evidence →
          </Link>
        </div>
      </div>
      <div className="wrap">
        <section>
          <small>Central research question</small>
          <h2>{question}</h2>
          <div className="grid five">
            {[
              "How do water, energy and chemical savings affect cost?",
              "When can cleaner technology recover its cost?",
              "When do defects or lost output outweigh savings?",
              "How does economic uncertainty affect investment?",
              "What limits adoption for smaller firms?",
            ].map((v, i) => {
              const Icon = [Droplets, Timer, Scale, ChartSpline, Building2][i];
              return (
                <Link
                  className="card"
                  key={v}
                  to={["/process", "/lab", "/lab", "/risk", "/adoption"][i]}
                >
                  <Icon />
                  <p>{v}</p>
                  <b>
                    {
                      [
                        "Translate resource costs",
                        "Model feasibility",
                        "Compare objectives",
                        "Test uncertainty",
                        "Screen adoption",
                      ][i]
                    }{" "}
                    →
                  </b>
                </Link>
              );
            })}
          </div>
          <p>
            <Link to="/evidence">
              Review the methodology and evidence behind each assumption →
            </Link>
          </p>
        </section>
        <section>
          <small>Prototype strengths</small>
          <h2>What you can investigate</h2>
          <div className="grid regions">
            {[
              [
                "Engineering economics",
                "Translate litres and kilowatt-hours into production expenses.",
              ],
              [
                "Local currencies",
                "Compare dated MMK and THB rates or apply a manual rate.",
              ],
              [
                "Demand planning",
                "Compare full output and production matched to orders.",
              ],
              [
                "Quality and cost",
                "Check whether lost sales outweigh resource savings.",
              ],
              [
                "Investment screening",
                "Compare capital recovery and downside risk.",
              ],
              [
                "Regional context",
                "Trace Myanmar, Thailand and global indicators to their sources.",
              ],
            ].map(([name, detail], i) => (
              <Link
                key={name}
                className="card"
                to={["/process", "/lab", "/lab", "/lab", "/risk", "/market"][i]}
              >
                <small>0{i + 1}</small>
                <h3>{name}</h3>
                <p>{detail}</p>
              </Link>
            ))}
          </div>
        </section>
        <section>
          <small>Live model preview / {market} defaults</small>
          <h2>From Process to Profit.</h2>
          <Metrics m={base} />
          <p>{notice}</p>
          <div className="grid">
            <article>
              <h3>Resource savings</h3>Monthly costs fall by{" "}
              {money(a.opex - b.opex)} after maintenance.
            </article>
            <article>
              <h3>Quality losses</h3>Higher rejection reduces monthly sales by
              {money(a.revenue - b.revenue)}.
            </article>
          </div>
          <h2>
            The most resource-efficient process is not necessarily the most
            economically viable process.
          </h2>
          <Go to="/lab">Test the trade-off</Go>
        </section>
        <section className="grid">
          <article>
            <h3>SDG 9 · Industry, Innovation and Infrastructure</h3>Explore
            accessible production upgrades for smaller manufacturers.
          </article>
          <article>
            <h3>SDG 12 · Responsible Consumption and Production</h3>Compare
            resource intensity with waste from rejection. Both goals describe
            research alignment only. Impact remains unmeasured.
          </article>
        </section>
        <section>
          <small>
            Independent exploratory research and decision-support prototype
          </small>
          <h2>{c.researcher}</h2>
          <div className="actions">
            <Link to="/about">About the researcher</Link>
            <Link to="/evidence">Research methodology</Link>
            <Link to="/evidence">Evidence register</Link>
            <Link to="/brief">Research brief</Link>
            {c.repositoryUrl && <a href={c.repositoryUrl}>GitHub source</a>}
          </div>
        </section>
      </div>
    </>
  );
}
