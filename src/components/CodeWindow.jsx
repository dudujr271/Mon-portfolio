import "../styles/CodeWindow.css";
import D from "../data/data";

export default function CodeWindow() {
  const competences = Object.values(D.stack).flat().slice(0, 4);
  return (
    <div className="code" aria-hidden="true">
      <div className="bar">
        <i style={{ background: "#ff5f57" }} />
        <i style={{ background: "#febc2e" }} />
        <i style={{ background: "#28c840" }} />
        <em>portfolio.js</em>
      </div>
      <pre>
<span className="k">const</span> <span className="c">developpeur</span> = {"{"}{"\n"}
{"  "}nom: <span className="s">"{D.nom}"</span>,{"\n"}
{"  "}role: <span className="s">"{D.roles[0]}"</span>,{"\n"}
{"  "}pays: <span className="s">"Sénégal"</span>,{"\n"}
{"  "}competences: [{competences.map((c, i) => (
  <span key={c}><span className="s">"{c}"</span>{i < competences.length - 1 ? ", " : ""}</span>
))}],{"\n"}
{"  "}statut: <span className="s">"Je construis..."</span>{"\n"}
{"}"};
      </pre>
    </div>
  );
}