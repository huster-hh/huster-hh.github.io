const languageButtons = document.querySelectorAll("[data-lang-switch]");
const storedLanguage = window.localStorage.getItem("preferred-language");
const urlLanguage = new URLSearchParams(window.location.search).get("lang");
const browserLanguage = navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";

function setLanguage(language) {
  const nextLanguage = language === "zh" ? "zh" : "en";
  document.body.dataset.lang = nextLanguage;
  document.documentElement.lang = nextLanguage === "zh" ? "zh-CN" : "en";
  window.localStorage.setItem("preferred-language", nextLanguage);

  languageButtons.forEach((button) => {
    const active = button.dataset.langSwitch === nextLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langSwitch));
});

setLanguage(urlLanguage || storedLanguage || browserLanguage);

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const visitorStats = document.querySelector(".visitor-stats");
const pageViewCounter = document.getElementById("busuanzi_value_site_pv");
const visitorCounter = document.getElementById("busuanzi_value_site_uv");

function hasCounterValue(element) {
  return element && /^\d[\d,]*$/.test(element.textContent.trim());
}

function updateVisitorStats() {
  if (!visitorStats || !pageViewCounter || !visitorCounter) {
    return;
  }

  visitorStats.hidden = !(hasCounterValue(pageViewCounter) && hasCounterValue(visitorCounter));
}

if (visitorStats && pageViewCounter && visitorCounter) {
  updateVisitorStats();

  const counterObserver = new MutationObserver(updateVisitorStats);
  const observerOptions = { childList: true, characterData: true, subtree: true };

  counterObserver.observe(pageViewCounter, observerOptions);
  counterObserver.observe(visitorCounter, observerOptions);
}
