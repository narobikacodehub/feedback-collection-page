const languageToggle = document.getElementById("languageToggle");
const form = document.getElementById("bugReportForm");
const formError = document.getElementById("formError");
const successPanel = document.getElementById("successPanel");
const resetButton = document.getElementById("resetButton");
const steps = document.getElementById("steps");
const characterCount = document.getElementById("characterCount");
const screenshot = document.getElementById("screenshot");
const uploadName = document.getElementById("uploadName");
const uploadArea = document.getElementById("uploadArea");

let language = "am";

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-am][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-placeholder-am][data-placeholder-en]").forEach((element) => {
    element.placeholder = element.dataset[`placeholder${language === "am" ? "Am" : "En"}`];
  });

  languageToggle.textContent = language === "am" ? "English" : "አማርኛ";
  languageToggle.setAttribute(
    "aria-label",
    language === "am" ? "Switch language" : "ቋንቋ መቀየር"
  );
  formError.textContent = "";

  document.querySelectorAll("select option[value='']").forEach((option) => {
    option.textContent = option.dataset[language];
  });
}

languageToggle.addEventListener("click", () => {
  setLanguage(language === "am" ? "en" : "am");
});

steps.addEventListener("input", () => {
  characterCount.textContent = steps.value.length;
});

screenshot.addEventListener("change", () => {
  uploadName.textContent = screenshot.files.length ? screenshot.files[0].name : "";
});

["dragenter", "dragover"].forEach((eventName) => {
  uploadArea.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadArea.classList.add("dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  uploadArea.addEventListener(eventName, () => {
    uploadArea.classList.remove("dragging");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.querySelectorAll(".invalid").forEach((element) => element.classList.remove("invalid"));

  if (!form.querySelector('input[name="category"]:checked')) {
    formError.textContent = language === "am"
      ? "እባክዎ የችግሩን አይነት ይምረጡ።"
      : "Please select an issue category.";
    form.querySelector(".choice-card").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (!form.querySelector('input[name="severity"]:checked')) {
    formError.textContent = language === "am"
      ? "እባክዎ የአሳሳቢነት ደረጃዎን ይምረጡ።"
      : "Please select a severity level.";
    form.querySelector(".severity-card").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const invalidFields = Array.from(form.querySelectorAll("[required]")).filter((field) => {
    if (field.type === "radio") return false;
    return !field.checkValidity();
  });

  if (invalidFields.length) {
    invalidFields.forEach((field) => field.classList.add("invalid"));
    formError.textContent = language === "am"
      ? "እባክዎ ሁሉንም አስፈላጊ መረጃዎች በትክክል ይሙሉ።"
      : "Please complete all required fields correctly.";
    invalidFields[0].focus();
    return;
  }

  formError.textContent = "";
  form.hidden = true;
  successPanel.hidden = false;
  successPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

resetButton.addEventListener("click", () => {
  form.reset();
  characterCount.textContent = "0";
  uploadName.textContent = "";
  form.querySelectorAll(".invalid").forEach((element) => element.classList.remove("invalid"));
  form.hidden = false;
  successPanel.hidden = true;
  document.querySelector(".report-card").scrollIntoView({ behavior: "smooth", block: "start" });
});
