const DATA_URL = "./guide-data.json";
const STORAGE_KEY = "himeji-chuo-guide-data";

let guideData = null;
let currentLang = "ja";
let currentCategory = "";

const schoolLogo = document.querySelector("#schoolLogo");
const schoolName = document.querySelector("#schoolName");
const schoolSubtitle = document.querySelector("#schoolSubtitle");
const categoryList = document.querySelector("#categoryList");
const categoryHeading = document.querySelector("#categoryHeading");
const guideKicker = document.querySelector("#guideKicker");
const guideTitle = document.querySelector("#guideTitle");
const guideText = document.querySelector("#guideText");
const languagePanel = document.querySelector(".language-panel");

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

async function loadGuideData() {
  const savedData = readSavedData();
  if (savedData) {
    return savedData;
  }

  try {
    const response = await fetch(DATA_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Cannot load ${DATA_URL}`);
    }
    return response.json();
  } catch (error) {
    if (window.GUIDE_DATA_FALLBACK) {
      return clone(window.GUIDE_DATA_FALLBACK);
    }
    throw error;
  }
}

function getLanguage(code) {
  return guideData.languages.find((language) => language.code === code) || guideData.languages[0];
}

function getCurrentCopy() {
  return guideData.ui[currentLang] || guideData.ui.ja;
}

function getCurrentGuide() {
  return guideData.guides.find((guide) => guide.id === currentCategory) || guideData.guides[0];
}

function getLocalizedValue(record, fallback = "") {
  return record?.[currentLang] || record?.ja || fallback;
}

function renderBrand() {
  schoolLogo.src = guideData.school.logo;
  schoolLogo.alt = `${guideData.school.name} ロゴ`;
  if (schoolName) {
    schoolName.textContent = guideData.school.name;
  }
  if (schoolSubtitle) {
    schoolSubtitle.textContent = guideData.school.subtitle;
  }
}

function renderLanguages() {
  languagePanel.innerHTML = "";

  guideData.languages.forEach((language) => {
    const button = document.createElement("button");
    button.className = "language-button";
    button.type = "button";
    button.dataset.lang = language.code;
    button.textContent = language.label;
    button.classList.toggle("active", language.code === currentLang);
    button.addEventListener("click", () => {
      currentLang = language.code;
      render();
    });
    languagePanel.appendChild(button);
  });
}

function renderCategories() {
  categoryList.innerHTML = "";

  guideData.guides.forEach((guide) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = getLocalizedValue(guide.title, "未設定");
    button.className = guide.id === currentCategory ? "active" : "";
    button.dataset.category = guide.id;
    button.addEventListener("click", () => {
      currentCategory = guide.id;
      render();
    });
    categoryList.appendChild(button);
  });
}

function renderGuide() {
  const copy = getCurrentCopy();
  const language = getLanguage(currentLang);
  const guide = getCurrentGuide();

  document.documentElement.lang = language.htmlLang;
  categoryHeading.textContent = copy.categoryHeading;
  guideKicker.textContent = copy.guideKicker;
  guideTitle.textContent = getLocalizedValue(guide?.title, "案内なし");
  guideText.textContent = getLocalizedValue(guide?.text, "案内文が登録されていません。");
}

function render() {
  renderBrand();
  renderLanguages();
  renderCategories();
  renderGuide();
}

function showLoading() {
  categoryHeading.textContent = "カテゴリ";
  guideKicker.textContent = "読み込み中";
  guideTitle.textContent = "Loading";
  guideText.textContent = "案内データを読み込んでいます。";
}

function showLoadError() {
  categoryHeading.textContent = "カテゴリ";
  guideKicker.textContent = "エラー";
  guideTitle.textContent = "案内データを読み込めません";
  guideText.textContent = "guide-data.json を確認してください。Webサーバー上ではJSONを読み込み、直接開いた場合は予備データを利用します。";
}

async function init() {
  showLoading();

  try {
    guideData = await loadGuideData();
    currentLang = guideData.languages[0]?.code || "ja";
    currentCategory = guideData.guides[0]?.id || "";
    render();
  } catch (error) {
    console.error(error);
    showLoadError();
  }
}

init();
