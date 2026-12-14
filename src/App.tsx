import { useState, useEffect } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { base, type Model } from "./data/scenarios";
import { initial, type Meta } from "./lib/export";
import { Context } from "./components/common/UI";
import { projectConfig as c } from "./data/projectConfig";
import Home from "./pages/Home";
import Overview, { Demo } from "./pages/Overview";
import Process from "./pages/ProcessToProfit";
import Lab from "./pages/FeasibilityLab";
import Risk from "./pages/RiskAndOptimization";
import Adoption from "./pages/IndustrialAdoption";
import Evidence, { Brief } from "./pages/ResearchEvidence";
import About from "./pages/About";
const pages = [
  ["/", "Home", Home],
  ["/overview", "60-Second Overview", Overview],
  ["/process", "Process to Profit", Process],
  ["/lab", "Feasibility Lab", Lab],
  ["/risk", "Risk & Optimization", Risk],
  ["/adoption", "Industrial Adoption", Adoption],
  ["/evidence", "Research & Evidence", Evidence],
  ["/about", "About", About],
  ["/demo", "Guided Demonstration", Demo],
  ["/brief", "Research brief", Brief],
] as const;
function Brand() {
  return (
    <Link className="brand" to="/">
      <img
        width="47"
        alt=""
        src={import.meta.env.BASE_URL + "images/mark.svg"}
      />
      <div>
        Nexus
        <br />
        Economics
      </div>
    </Link>
  );
}
export default function App() {
  const [open, toggle] = useState(false),
    [m, update] = useState(base),
    [meta, identify] = useState(initial);
  const { pathname } = useLocation();
  useEffect(() => {
    toggle(false);
    window.scrollTo(0, 0);
    document.title =
      (pages.find((p) => p[0] === pathname)?.[1] ?? "Page") +
      " | Nexus Economics";
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname]);
  function set(v: Model, id?: Meta) {
    update(v);
    if (id) identify(id);
  }
  return (
    <Context.Provider value={{ m, set, meta }}>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap top">
          <Brand />
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Navigation"
            aria-controls="nav"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={open ? "open" : ""}>
            {pages.slice(0, 8).map(([url, title]) => (
              <NavLink key={url} onClick={() => toggle(false)} to={url}>
                {title}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main tabIndex={-1} className={pathname === "/" ? "" : "wrap inner"}>
        <Routes>
          {pages.map(([url, , Page]) => (
            <Route key={url} path={url} element={<Page />} />
          ))}
          <Route path="*" element={<Link to="/">Return home</Link>} />
        </Routes>
      </main>
      <footer>
        <div className="wrap actions">
          <Brand />
          <div>
            Engineering Sustainability. Evaluating Viability.
            <br /> Enabling Industrial Transformation.
          </div>
          <Link to="/brief">Research brief</Link>
          <Link to="/evidence">Evidence register</Link>
          <a href={c.cottonNexusUrl}>Cotton Nexus ↗</a>
        </div>
      </footer>
    </Context.Provider>
  );
}
