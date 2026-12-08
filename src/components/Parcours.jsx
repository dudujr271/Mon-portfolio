import "../styles/Parcours.css";
import D from "../data/data";
import SectionHead from "./SectionHead";
import Tags from "./Tags";

export default function Parcours() {
  return (
    <section id="parcours">
      <div className="wrap">
        <SectionHead before="Mon" accent="parcours" text="Mes expériences et mon engagement" />
        <div className="tl">
          {D.parcours.map((e) => (
            <div className="card" key={e.titre}>
              <span className="when">{e.quand}</span>
              <h3>{e.titre}</h3>
              <div className="lieu">{e.lieu}</div>
              <p>{e.texte}</p>
              <Tags items={e.tags} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
