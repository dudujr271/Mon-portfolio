import "../styles/SocialLinks.css";
import D from "../data/data";

export default function SocialLinks() {
  return (
    <div className="soc">
      {D.liens.map(([short, name, url]) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>{short}</a>
      ))}
    </div>
  );
}
