import "../styles/Splash.css";
import D from "../data/data";

export default function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <div>
        <small>BIENVENUE CHEZ</small>
        <h1>{D.nom}</h1>
        <i />
      </div>
    </div>
  );
}
