import "../styles/Contact.css";
import { useState } from "react";
import D from "../data/data";
import SectionHead from "./SectionHead";

const FORMSPREE_URL = "https://formspree.io/f/TON_ID";

export default function Contact() {
  const [statut, setStatut] = useState("idle"); // idle | envoi | ok | erreur

  const envoyer = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatut("envoi");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        form.reset();
        setStatut("ok");
      } else {
        setStatut("erreur");
      }
    } catch {
      setStatut("erreur");
    }
  };

  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead before="Travaillons" accent="ensemble" text="Un projet, une idée, une collaboration ? Écris-moi." />
        <form className="cform" onSubmit={envoyer}>
          <input name="nom" placeholder="Ton nom" required aria-label="Ton nom" />
          <input name="email" type="email" placeholder="Ton e-mail" required aria-label="Ton e-mail" />
          <textarea name="message" rows={5} placeholder="Ton message" required aria-label="Ton message" />
          <button className="btn pr" type="submit" disabled={statut === "envoi"}>
            {statut === "envoi" ? "Envoi..." : "Envoyer le message"}
          </button>
          {statut === "ok" && <p role="status">Merci ! Ton message a bien été envoyé.</p>}
          {statut === "erreur" && <p role="alert">Une erreur est survenue. Écris-moi directement par e-mail.</p>}
        </form>
        <div className="info">
          <a href={`mailto:${D.contact.email}`}>{D.contact.email}</a> · {D.contact.tel}
        </div>
      </div>
    </section>
  );
}