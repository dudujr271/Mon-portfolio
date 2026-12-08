import "../styles/Portfolio.css";
import { useState } from "react";
import D from "../data/data";
import SectionHead from "./SectionHead";
import ProjectCard from "./ProjectCard";
import StackCard from "./StackCard";

const TABS = [["projets", "Projets"], ["stack", "Technologies"]];

export default function Portfolio() {
  const [tab, setTab] = useState("projets");
  return (
    <section id="portfolio">
      <div className="wrap">
        <SectionHead before="Mon" accent="portfolio" text="Mes projets et les technologies que j'utilise" />
        <div className="tabs" role="tablist">
          {TABS.map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              className={tab === key ? "on" : ""}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid3">
          {tab === "projets"
            ? D.projets.map((p) => <ProjectCard key={p.nom} projet={p} />)
            : Object.entries(D.stack).map(([g, l]) => <StackCard key={g} groupe={g} liste={l} />)}
        </div>
      </div>
    </section>
  );
}
