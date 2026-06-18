const DATA_URL = "./guide-data.json";
const STORAGE_KEY = "himeji-chuo-guide-data";

let defaultData = null;
let guideData = null;
let selectedId = "";
let languages = [];

const guideAdminList = document.querySelector("#guideAdminList");
const guideForm = document.querySelector("#guideForm");
const formHeading = document.querySelector("#formHeading");
const saveMessage = document.querySelector("#saveMessage");
const newGuideButton = document.querySelector("#newGuideButton");
const duplicateButton = document.querySelector("#duplicateButton");
const deleteButton = document.querySelector("#deleteButton");
const resetButton = document.querySelector("#resetButton");
const exportButton = document.querySelector("#exportButton");

const fields = {
  id: document.querySelector("#guideId"),
  title: {
    ja: document.querySelector("#titleJa"),
    en: document.querySelector("#titleEn"),
    zh: document.querySelector("#titleZh"),
    vi: document.querySelector("#titleVi"),
    ne: document.querySelector("#titleNe"),
    my: document.querySelector("#titleMy")
  },
  text: {
    ja: document.querySelector("#textJa"),
    en: document.querySelector("#textEn"),
    zh: document.querySelector("#textZh"),
    vi: document.querySelector("#textVi"),
    ne: document.querySelector("#textNe"),
    my: document.querySelector("#textMy")
  }
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function loadDefaultData() {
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

function readData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : clone(defaultData);
  } catch {
    return clone(defaultData);
  }
}

function saveData(message = "保存しました。受付画面に戻ると、このブラウザでは反映されます。") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(guideData));
  saveMessage.textContent = message;
}

function findSelectedGuide() {
  return guideData.guides.find((guide) => guide.id === selectedId) || guideData.guides[0];
}

function makeGuideId(value) {
  const base = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `guide-${Date.now()}`;
}

function makeLocalizedRecord(defaults) {
  const record = {};
  languages.forEach((language) => {
    record[language.code] = defaults[language.code] || defaults.ja || "";
  });
  return record;
}

function emptyGuide() {
  return {
    id: `guide-${Date.now()}`,
    title: makeLocalizedRecord({
      ja: "新しい案内",
      en: "New guide",
      zh: "新的说明",
      vi: "Hướng dẫn mới",
      ne: "नयाँ जानकारी",
      my: "လမ်းညွှန်အသစ်"
    }),
    text: makeLocalizedRecord({
      ja: "ここに日本語の案内文を入力してください。",
      en: "Enter the English guide text here.",
      zh: "请在这里输入中文说明。",
      vi: "Nhập nội dung hướng dẫn tiếng Việt tại đây.",
      ne: "यहाँ नेपाली जानकारी लेख्नुहोस्।",
      my: "ဤနေရာတွင် မြန်မာဘာသာဖြင့် လမ်းညွှန်စာသားရေးပါ။"
    })
  };
}

function renderList() {
  guideAdminList.innerHTML = "";

  guideData.guides.forEach((guide) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = guide.title.ja || guide.id;
    button.className = guide.id === selectedId ? "active" : "";
    button.addEventListener("click", () => {
      selectedId = guide.id;
      render();
    });
    guideAdminList.appendChild(button);
  });
}

function fillForm() {
  const guide = findSelectedGuide();
  if (!guide) {
    guideForm.reset();
    formHeading.textContent = "案内を追加";
    return;
  }

  formHeading.textContent = `案内を編集: ${guide.title.ja || guide.id}`;
  fields.id.value = guide.id;
  languages.forEach((language) => {
    const code = language.code;
    fields.title[code].value = guide.title[code] || "";
    fields.text[code].value = guide.text[code] || "";
  });
}

function collectFormGuide() {
  const title = {};
  const text = {};

  languages.forEach((language) => {
    const code = language.code;
    title[code] = fields.title[code].value.trim();
    text[code] = fields.text[code].value.trim();
  });

  return {
    id: makeGuideId(fields.id.value),
    title,
    text
  };
}

function render() {
  renderList();
  fillForm();
}

guideForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const guide = collectFormGuide();
  const index = guideData.guides.findIndex((item) => item.id === selectedId);
  const duplicateId = guideData.guides.some((item) => item.id === guide.id && item.id !== selectedId);

  if (duplicateId) {
    saveMessage.textContent = "同じ管理用IDがあります。別のIDにしてください。";
    return;
  }

  if (index >= 0) {
    guideData.guides[index] = guide;
  } else {
    guideData.guides.push(guide);
  }

  selectedId = guide.id;
  saveData();
  render();
});

newGuideButton.addEventListener("click", () => {
  const guide = emptyGuide();
  guideData.guides.push(guide);
  selectedId = guide.id;
  saveData("新しい案内を追加しました。内容を編集して保存してください。");
  render();
});

duplicateButton.addEventListener("click", () => {
  const guide = collectFormGuide();
  guide.id = `${guide.id}-${Date.now()}`;
  guide.title.ja = `${guide.title.ja} コピー`;
  guideData.guides.push(guide);
  selectedId = guide.id;
  saveData("複製しました。必要に応じて内容を編集してください。");
  render();
});

deleteButton.addEventListener("click", () => {
  if (guideData.guides.length <= 1) {
    saveMessage.textContent = "案内は最低1件必要です。";
    return;
  }

  guideData.guides = guideData.guides.filter((guide) => guide.id !== selectedId);
  selectedId = guideData.guides[0].id;
  saveData("削除しました。");
  render();
});

resetButton.addEventListener("click", () => {
  guideData = clone(defaultData);
  selectedId = guideData.guides[0]?.id || "";
  localStorage.removeItem(STORAGE_KEY);
  saveMessage.textContent = "初期データに戻しました。";
  render();
});

exportButton.addEventListener("click", () => {
  const fileText = `${JSON.stringify(guideData, null, 2)}\n`;
  const blob = new Blob([fileText], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "guide-data.json";
  link.click();
  URL.revokeObjectURL(url);
  saveMessage.textContent = "guide-data.jsonを書き出しました。";
});

async function init() {
  try {
    defaultData = await loadDefaultData();
    guideData = readData();
    languages = guideData.languages;
    selectedId = guideData.guides[0]?.id || "";
    render();
  } catch (error) {
    console.error(error);
    saveMessage.textContent = "guide-data.jsonを読み込めませんでした。ファイル構成を確認してください。";
  }
}

init();
