import "../styles/StackCard.css";
import Tags from "./Tags";

export default function StackCard({ groupe, liste }) {
  return (
    <div className="card stack">
      <h3>{groupe}</h3>
      <Tags items={liste} />
    </div>
  );
}
