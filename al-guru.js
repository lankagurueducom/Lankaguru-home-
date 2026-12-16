/* AL GURU PAGE SETTINGS — edit links, subjects and teacher cards here. */
const AL_PAGE_LINKS = {
  discovery: "#",
  search: "search.html",
  postAds: "#",
  moreTeachers: "#",
  whatsapp: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36",
  telegram: "https://t.me/smartclassroomlk"
};

const AL_STREAMS = [
  { title: "Physical Science", subtitle: "Physics · Chemistry · Combined Mathematics", link: "#" },
  { title: "Bio Science", subtitle: "Biology · Chemistry · Physics", link: "#" },
  { title: "Commerce", subtitle: "Accounting · Business Studies · Economics", link: "#" },
  { title: "Engineering Technology", subtitle: "Engineering Technology stream", link: "#" },
  { title: "Bio Systems Technology", subtitle: "Bio Systems Technology stream", link: "#" },
  { title: "Arts", subtitle: "Arts and humanities stream", link: "#" }
];

const AL_EXAM_DATE = "2027-08-03T08:00:00"; // Sri Lanka local time: YYYY-MM-DDTHH:MM:SS
const AL_RESULTS_URL = "https://www.doenets.lk/";

const AL_TEACHERS = [
  { title: "Sample — Education", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80", link: "#" },
  { title: "Sample — Books", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80", link: "#" },
  { title: "Sample — Learning", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80", link: "#" }
];

function makeALink(url, className, label) {
  const a = document.createElement("a");
  a.className = className;
  a.href = url || "#";
  if (label) a.textContent = label;
  if (!url || url === "#") a.addEventListener("click", e => {
    e.preventDefault();
    alert("Add the destination link in al-guru.js.");
  });
  return a;
}

function renderStreams() {
  const target = document.getElementById("alStreamGrid");
  target.innerHTML = "";
  const sinhalaNames = ["භෞතික විද්‍යා ධාරාව", "ජීව විද්‍යා ධාරාව", "වාණිජ්‍ය ධාරාව", "ඉංජිනේරු තාක්ෂණවේදය", "ජෛව පද්ධති තාක්ෂණවේදය", "කලා ධාරාව"];
  const sinhalaSubs = ["භෞතික විද්‍යාව · රසායන විද්‍යාව · සංයුක්ත ගණිතය", "ජීව විද්‍යාව · රසායන විද්‍යාව · භෞතික විද්‍යාව", "ගිණුම්කරණය · ව්‍යාපාර අධ්‍යයනය · ආර්ථික විද්‍යාව", "ඉංජිනේරු තාක්ෂණවේදය විෂය ධාරාව", "ජෛව පද්ධති තාක්ෂණවේදය විෂය ධාරාව", "කලා හා මානව ශාස්ත්‍ර විෂය ධාරාව"];
  AL_STREAMS.forEach((item, index) => {
    const a = makeALink(item.link, "al-stream-card", "");
    const number = document.createElement("span");
    number.className = "al-stream-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const copy = document.createElement("span");
    copy.className = "al-stream-copy";
    const title = document.createElement("strong");
    title.textContent = alLanguage === "si" ? sinhalaNames[index] : item.title;
    const subtitle = document.createElement("small");
    subtitle.textContent = alLanguage === "si" ? sinhalaSubs[index] : item.subtitle;
    copy.append(title, subtitle);
    a.append(number, copy);
    target.appendChild(a);
  });
}

function renderALCountdown() {
  const target = document.getElementById("alCountdown");
  target.innerHTML = "";
  const card = document.createElement("article");
  card.className = "countdown-card";
  const heading = document.createElement("h3");
  heading.textContent = alLanguage === "si" ? "අ.පො.ස. උසස් පෙළ විභාගය" : "GCE A/L Examination";
  const values = document.createElement("div");
  values.className = "countdown-values";
  const units = alLanguage === "si" ? ["දින", "පැය", "මිනිත්තු", "තත්පර"] : ["Days", "Hours", "Minutes", "Seconds"];
  const cells = units.map(unit => {
    const cell = document.createElement("div");
    cell.className = "countdown-unit";
    const number = document.createElement("strong");
    number.textContent = "0";
    const caption = document.createElement("span");
    caption.textContent = unit;
    cell.append(number, caption);
    values.appendChild(cell);
    return number;
  });
  card.append(heading, values);
  target.appendChild(card);

  const update = () => {
    const remaining = new Date(AL_EXAM_DATE).getTime() - Date.now();
    if (!Number.isFinite(remaining)) {
      cells.forEach(cell => cell.textContent = "--");
      heading.textContent = "Set a valid A/L exam date in al-guru.js";
      return;
    }
    if (remaining <= 0) {
      cells.forEach(cell => cell.textContent = "00");
      heading.textContent = alLanguage === "si" ? "උසස් පෙළ විභාගය ආරම්භ වී ඇත" : "GCE A/L Examination — Exam started";
      return;
    }
    let seconds = Math.floor(remaining / 1000);
    const days = Math.floor(seconds / 86400); seconds %= 86400;
    const hours = Math.floor(seconds / 3600); seconds %= 3600;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    [days, hours, minutes, secs].forEach((value, i) => cells[i].textContent = String(value).padStart(2, "0"));
  };
  update();
  window.setInterval(update, 1000);
}

function renderTeachers() {
  const target = document.getElementById("teacherGrid");
  AL_TEACHERS.forEach(item => {
    const a = makeALink(item.link, "teacher-card", "");
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";
    const title = document.createElement("span");
    title.textContent = item.title;
    a.append(img, title);
    target.appendChild(a);
  });
}

function applyALLinks() {
  const pairs = [
    ["discoveryButton", AL_PAGE_LINKS.discovery],
    ["postAdsButton", AL_PAGE_LINKS.postAds],
    ["moreTeachersButton", AL_PAGE_LINKS.moreTeachers],
    ["whatsappButton", AL_PAGE_LINKS.whatsapp],
    ["telegramButton", AL_PAGE_LINKS.telegram],
    ["alResultsButton", AL_RESULTS_URL]
  ];
  pairs.forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = url || "#";
    if (url && /^https?:\/\//i.test(url)) {
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
    if (!url || url === "#") el.addEventListener("click", e => {
      e.preventDefault();
      alert("Add the destination link in al-guru.js.");
    });
  });
}

document.getElementById("siteSearch")?.addEventListener("submit", event => {
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim();
  if (query) window.location.href = AL_PAGE_LINKS.search + "?q=" + encodeURIComponent(query);
});

let alLanguage = "en";
function setALLanguage(language) {
  alLanguage = language;
  document.documentElement.lang = language === "si" ? "si" : "en";
  document.querySelectorAll("[data-en][data-si]").forEach(element => {
    element.innerHTML = element.dataset[language];
  });
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.placeholder = searchInput.dataset["placeholder" + (language === "si" ? "Si" : "En")];
  const toggle = document.getElementById("languageToggle");
  if (toggle) toggle.textContent = language === "si" ? "English" : "සිංහල";
  renderStreams();
  renderALCountdown();
}
document.getElementById("languageToggle")?.addEventListener("click", () => {
  setALLanguage(alLanguage === "en" ? "si" : "en");
});

renderStreams();
renderALCountdown();
renderTeachers();
applyALLinks();
