import "../styles/ProjectCard.css";
import Tags from "./Tags";

export default function ProjectCard({ projet }) {
  return (
    <div className="card proj">
      {projet.image && (
        <img className="pimg" src={projet.image} alt={`Aperçu de ${projet.nom}`} loading="lazy" />
      )}
      <h3>{projet.nom}</h3>
      <p>{projet.texte}</p>
      <Tags items={projet.tech} />
      <div className="plinks">
        {projet.demo && <a href={projet.demo} target="_blank" rel="noreferrer">Démo en ligne</a>}
        {projet.code && <a href={projet.code} target="_blank" rel="noreferrer">Code GitHub</a>}
      </div>
    </div>
  );
}