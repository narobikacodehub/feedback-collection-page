const languageToggle = document.getElementById("language-toggle");
const form = document.getElementById("content-request-form");
const notice = document.getElementById("form-notice");
const details = document.getElementById("details");
let language = "am";

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-am], [data-en]").forEach((element) => {
    element.hidden = !element.hasAttribute(`data-${language}`);
  });
  details.placeholder = details.dataset[`placeholder${language === "am" ? "Am" : "En"}`];
  languageToggle.textContent = language === "am" ? "English" : "አማርኛ";
  languageToggle.setAttribute("aria-label", language === "am" ? "Switch language" : "ቋንቋ መቀየር");
  notice.textContent = "";
}

languageToggle.addEventListener("click", () => {
  setLanguage(language === "am" ? "en" : "am");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const hasTopics = form.querySelector('input[name="topics"]:checked');

  if (!hasTopics && !details.value.trim()) {
    notice.textContent = language === "am"
      ? "እባክዎ ቢያንስ አንድ ርዕስ ይምረጡ ወይም ዝርዝር ይጻፉ።"
      : "Please select at least one topic or write a request.";
    return;
  }

  notice.textContent = language === "am"
    ? "ይህ የቅጹ ቅድመ እይታ ነው፤ ጥያቄዎን ለመቀበል Formspree ወይም የአገልጋይ መድረሻ ማገናኘት ያስፈልጋል።"
    : "This is a form preview. Connect Formspree or a server endpoint to receive submissions.";
});