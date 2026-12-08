import "../styles/Hero.css";
import D from "../data/data";
import useTyping from "../hooks/useTyping";
import CodeWindow from "./CodeWindow";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  const role = useTyping(D.roles);
  return (
    <section id="accueil" className="hero">
      <div className="wrap">
        <div>
          <span className="pill">Disponible pour des projets</span>
          <h1>{D.prenoms} <span>{D.nomFamille}</span></h1>
          <div className="type" aria-label={D.roles.join(", ")}>{role}</div>
          <p className="lead">{D.intro}</p>
          <div className="btns">
            <a className="btn pr" href="#portfolio">Voir mes projets</a>
            <a className="btn" href="#contact">Me contacter</a>
             <a className="btn" href={import.meta.env.BASE_URL + "/cv.pdf"} download>Télécharger mon CV</a>
          </div>
          <SocialLinks />
        </div>
        <CodeWindow />
      </div>
    </section>
  );
}
