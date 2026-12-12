import { useState } from "react";
import "../styles/Contact.css";
import D from "../data/data";
import SectionHead from "./SectionHead";

const ACCESS_KEY = "95efc4ca-dd19-41d3-a2eb-6f52c36ccf26";

export default function Contact() {
  const [etat, setEtat] = useState("repos"); 

  const envoyer = async (e) => {
    e.preventDefault();
    const form = e.target;
    const f = new FormData(form);
    setEtat("envoi");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: f.get("nom"),
          email: f.get("email"),
          message: f.get("message"),
          subject: `Nouveau message de ${f.get("nom")} (portfolio)`,
        }),
      });
      const data = await res.json();
      if (data.success) { setEtat("ok"); form.reset(); } else setEtat("erreur");
    } catch {
      setEtat("erreur");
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
          <button className="btn pr" type="submit" disabled={etat === "envoi"}>
            {etat === "envoi" ? "Envoi..." : "Envoyer le message"}
          </button>
          {etat === "ok" && <p className="msg ok">Merci ! Ton message a bien été envoyé.</p>}
          {etat === "erreur" && <p className="msg ko">Le message n'a pas pu partir. Réessaie ou écris-moi directement par e-mail.</p>}
        </form>
        <div className="info">
          <a href={`mailto:${D.contact.email}`}>{D.contact.email}</a> · {D.contact.tel}
        </div>
      </div>
    </section>
  );
}