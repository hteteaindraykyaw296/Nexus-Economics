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
import { base } from "../data/scenarios";
import { calculate, fmt } from "../lib/economics";
export default function Home() {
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
              Explore how resource-efficient textile production can become
              economically viable through engineering economics, operational
              analysis, and evidence-based decision-making.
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
            The two-project ecosystem
            <i />
          </small>
          <div className="flow">
            <a href={c.cottonNexusUrl}>
              <strong>
                <Sprout />
              </strong>
              <div>
                <h3>Cotton Nexus</h3>The science of sustainable textile
                production.
              </div>
              <ArrowUpRight size={18} />
            </a>
            <span>+</span>
            <Link to="/process">
              <strong>
                <ChartNoAxesCombined />
              </strong>
              <div>
                <h3>Nexus Economics</h3>The economics of industrial
                sustainability.
              </div>
            </Link>
            <ArrowRight />
            <div>
              <Factory />
              <h3>Sustainable Industrial Transformation</h3>
            </div>
          </div>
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
          <div className="grid five">
            {[
              [
                "Resource costs",
                "Trace litres and kilowatt-hours to operating expenses.",
              ],
              [
                "Feasibility",
                "Change a process input and see unit cost and payback update.",
              ],
              [
                "Competing goals",
                "Balance water savings against returns under a quality limit.",
              ],
              ["Risk", "Rank the assumptions that change the result most."],
              [
                "Transparency",
                "Check each default, equation and evidence class.",
              ],
            ].map(([name, detail], i) => (
              <Link
                key={name}
                className="card"
                to={["/process", "/lab", "/risk", "/risk", "/evidence"][i]}
              >
                <small>0{i + 1}</small>
                <h3>{name}</h3>
                <p>{detail}</p>
              </Link>
            ))}
          </div>
        </section>
        <section>
          <small>Live model preview / Base</small>
          <h2>From Process to Profit.</h2>
          <Metrics m={base} />
          <p>{notice}</p>
          <div className="grid">
            <article>
              <h3>Resource savings</h3>Monthly costs fall by USD{" "}
              {fmt(a.opex - b.opex)} after maintenance.
            </article>
            <article>
              <h3>Quality losses</h3>Higher rejection reduces monthly sales by
              USD {fmt(a.revenue - b.revenue)}.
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
