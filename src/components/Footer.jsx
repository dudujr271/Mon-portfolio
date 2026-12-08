import "../styles/Footer.css";
import D from "../data/data";

export default function Footer() {
  return <footer>© {new Date().getFullYear()} {D.nom}. Fait à Dakar.</footer>;
}
