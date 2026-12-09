// Language switch: remember choice and go to the same page in the other language
function altPath(lang) {
  const link = document.querySelector(
    `link[rel="alternate"][hreflang="${lang}"]`,
  );
  const fallback = lang === "hr" ? "/" : "/en/";
  if (!link) return fallback;
  const path = new URL(link.href).pathname;
  return /404\/?$/.test(path) ? fallback : path;
}

function setLang(lang) {
  const maxAge = 60 * 60 * 24 * 365; // 1 year
  document.cookie = `lang=${lang}; path=/; max-age=${maxAge}; SameSite=Lax`;
  window.location.href = altPath(lang);
}

document.getElementById("to-hr")?.addEventListener("click", () => setLang("hr"));
document.getElementById("to-en")?.addEventListener("click", () => setLang("en"));
