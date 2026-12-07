const key = "atelier.clasa-zambaretilor.original";
const field = document.getElementById("artifactUrl");
const shortcut = document.getElementById("shortcut");
const openArtifact = document.getElementById("artifactOpen");
const removeUrl = document.getElementById("removeUrl");
const status = document.getElementById("shortcutStatus");

function validArtifact(value) {
  try {
    const url = new URL(value);
    if (url.origin === "https://claude.ai" && !url.username && !url.password &&
        /^\/artifact\/[a-z\d]+\/?$/i.test(url.pathname)) {
      return url.origin + url.pathname;
    }
  } catch {
    return "";
  }
  return "";
}

function showArtifact(url) {
  field.value = url;
  openArtifact.hidden = !url;
  if (url) openArtifact.href = url;
  else openArtifact.removeAttribute("href");
  removeUrl.hidden = !url;
}

shortcut.addEventListener("submit", event => {
  event.preventDefault();
  const url = validArtifact(field.value);
  if (!url) {
    status.textContent = "Adaugă o adresă de forma https://claude.ai/artifact/…";
    return;
  }
  showArtifact(url);
  try {
    localStorage.setItem(key, url);
    status.textContent = "Scurtătura a fost salvată în acest browser.";
  } catch {
    status.textContent = "Scurtătura se poate deschide din această pagină. Browserul a blocat salvarea.";
  }
});
removeUrl.addEventListener("click", () => {
  try {
    localStorage.removeItem(key);
    showArtifact("");
    status.textContent = "Scurtătura a fost ștearsă.";
  } catch {
    showArtifact("");
    status.textContent = "Browserul a blocat ștergerea datelor salvate.";
  }
});

const incoming = validArtifact(new URLSearchParams(location.hash.slice(1)).get("original") || "");
let saved = "";
try {
  saved = validArtifact(localStorage.getItem(key) || "");
} catch {
  // The fragment can still be used with storage disabled.
}
showArtifact(incoming || saved);
if (incoming) history.replaceState(null, "", location.pathname + location.search);
