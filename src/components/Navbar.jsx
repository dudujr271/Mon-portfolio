import "../styles/Navbar.css";
import { useState } from "react";
import D, { SECTIONS } from "../data/data";

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="n" aria-label="Navigation principale">
      <div className="in">
        <b>{D.court}</b>
        <button
          className="burger"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
        <div className={`links ${open ? "open" : ""}`}>
          {SECTIONS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "on" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}