import "../styles/SectionHead.css";
export default function SectionHead({ before, accent, text }) {
  return (
    <div className="head">
      <h2>{before} <span>{accent}</span></h2>
      <p>{text}</p>
    </div>
  );
}
