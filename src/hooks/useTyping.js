import { useEffect, useState } from "react";

// Écrit puis efface les mots en boucle
export default function useTyping(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, deleting = false, id;
    const tick = () => {
      const w = words[i];
      j += deleting ? -1 : 1;
      setText(w.slice(0, j));
      let wait = deleting ? 35 : 75;
      if (!deleting && j === w.length) { deleting = true; wait = 1400; }
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % words.length; wait = 300; }
      id = setTimeout(tick, wait);
    };
    tick();
    return () => clearTimeout(id);
  }, []);
  return text;
}
