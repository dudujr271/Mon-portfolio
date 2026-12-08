import "../styles/About.css";
import { useState } from "react";
import D from "../data/data";

export default function About() {
  const [photoOk, setPhotoOk] = useState(true);
  const initiales = D.nom.split(" ").filter(Boolean).map((m) => m[0]).slice(0, 2).join("");
  return (
    <section id="apropos" className="about">
      <div className="wrap">
        <div
          className="ph"
          role="img"
          aria-label={`Photo de ${D.nom}`}
          style={photoOk ? { backgroundImage: `url(${D.photo})` } : undefined}
        >
          {!photoOk && initiales}
          {photoOk && <img src={D.photo} alt="" hidden onError={() => setPhotoOk(false)} />}
        </div>
        <div>
          <div className="hi">Salut, je suis</div>
          <h3>{D.nom}</h3>
          {D.apropos.map((p, i) => <p key={i}>{p}</p>)}
          <div className="stats">
            {D.chiffres.map(([a, b]) => (
              <div className="card" key={a}><b>{a}</b><span>{b}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
