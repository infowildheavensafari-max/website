import { useEffect } from "react";
const BASE = "Wild Heaven Safari";
export function useSeo(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}, Bardiya` : "Wild Heaven Safari | Stay, Jungle Safari & Experiences in Bardiya, Nepal";
    if (description) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
      m.content = description;
    }
    let c = document.querySelector('link[rel="canonical"]');
    if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); }
    c.href = window.location.origin + window.location.pathname;
  }, [title, description]);
}
