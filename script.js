/*
 LANKA GURU — HOMEPAGE MANUAL EDITING GUIDE
 Edit only the clearly labelled settings and content arrays below.
 To remove an item, delete its object from its array.
 Use a full image URL or a file path inside the website folder.
*/

/* 1) SITE LINKS — replace # with your own page or contact links. */
const SITE_LINKS = {
  home: "https://www.smartclassroom-lk-com.workers.dev/",
  about: "https://about--us.smartclassroom-lk-com.workers.dev/",
  contact: "https://contact--us.smartclassroom-lk-com.workers.dev/",
  search: "search.html",
  whatsapp: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36",
  telegram: "https://t.me/smartclassroomlk",
  postAds: "#",       // Paste your Post Ads/contact form link.
  findTeachers: "#",  // Paste your Find Teachers page/link.
  moreAds: "#",       // Paste the page that shows all advertisements.
  appDownload: "Lanka-Guru.apk",   // Paste your Android app download URL.
  discovery: "#"      // Paste your Discovery page URL.
};

/* 2) EXAM HUB BUTTONS — edit the button name, image and link manually. */
const EXAM_PATHS = [
  { title: "AL Guru", subtitle: "Advanced Level learning hub", image: "al-guru-logo.webp", link: "al-guru.html" },
  { title: "OL Guru", subtitle: "Ordinary Level learning hub", image: "ol-guru-logo.png", link: "#" }
];

/* 3) GRADE BUTTONS — add, remove, rename or change links here. */
const GRADES = [
  { title: "Grade 6", link: "#" },
  { title: "Grade 7", link: "#" },
  { title: "Grade 8", link: "#" },
  { title: "Grade 9", link: "#" }
];

/* 4) MANUAL CONTENT — edit the video, ads, counters, results and posts here. */
const MANUAL_CONTENT = {
  // Use a direct MP4 or WebM video file URL. It will autoplay muted and loop.
  featuredVideo: "electric.mp4",

  // : title, image and link. Replace the sample images and links.
  teacher: [
    { title: "Sample — Education", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" },
    { title: "sample — Books", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" },
    { title: "sample — Learning", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" }
  ],

  // EXAM COUNTDOWNS: change title and date/time. Use Sri Lanka local time.
  // Format: YYYY-MM-DDTHH:MM:SS
  examCounters: [
    { title: "GCE A/L Examination", date: "2027-08-03T08:00:00" },
    { title: "GCE O/L Examination", date: "2027-12-07T08:00:00" },
    { title: "Grade 5 Scholarship Examination", date: "2027-08-01T09:30:00" }
  ],

  // RESULTS: edit the button titles and official destination links.
  results: [
    { title: "GCE A/L Exam", link: "https://www.doenets.lk/" },
    { title: "GCE O/L Exam", link: "https://www.doenets.lk/" },
    { title: "Scholarship Exam", link: "https://www.doenets.lk/" }
  ],

  // NEWS: add/remove news cards. Each item has title, image, description and link.
  news: [
    { title: "Education News Updates", image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80", description: "Sample news card. Replace this text with your news summary.", link: "https://example.com/" },
    { title: "Learning and Technology", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", description: "Share useful updates, announcements and learning opportunities.", link: "https://example.com/" }
  ],

  // MYSTERIOUS WORLD: add/remove posts with title, image and link.
  mysteriousWorld: [
    { title: "The Mystery of the Deep Ocean", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" },
    { title: "Ancient Places and Lost Stories", image: "https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" }
  ],

  // MYSTERIOUS UNIVERSE: add/remove posts with title, image and link.
  mysteriousUniverse: [
    { title: "A Journey Through the Galaxy", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" },
    { title: "The Wonders of Distant Planets", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80", link: "https://example.com/" }
  ]
};

function makeLink(url, className, label, openNewTab = false) {
  const a = document.createElement("a");
  a.className = className;
  a.href = url || "#";
  if (label) a.textContent = label;
  if (!url || url === "#") {
    a.addEventListener("click", event => {
      event.preventDefault();
      alert("Add your destination link in script.js.");
    });
  }
  if (openNewTab && url && /^https?:\/\//i.test(url)) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  return a;
}

function renderVideo() {
  const frame = document.getElementById("featuredVideoFrame");
  if (!frame) return;
  const url = String(MANUAL_CONTENT.featuredVideo || "").trim();
  if (!url) return;
  const video = document.createElement("video");
  video.className = "featured-video";
  video.src = url;
  video.controls = true;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("aria-label", "Lanka Guru featured video");
  frame.replaceChildren(video);
}

function renderExamPaths() {
  const target = document.getElementById("examPathGrid");
  if (!target) return;
  EXAM_PATHS.forEach(item => {
    const a = makeLink(item.link, "exam-path-card", "");
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title + " logo";
    img.loading = "lazy";
    const copy = document.createElement("span");
    copy.className = "exam-path-copy";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const subtitle = document.createElement("span");
    subtitle.textContent = item.subtitle || "Open learning hub";
    copy.append(title, subtitle);
    a.append(img, copy);
    target.appendChild(a);
  });
}

function renderGrades() {
  const target = document.getElementById("gradeGrid");
  if (!target) return;
  GRADES.forEach(item => {
    const a = makeLink(item.link, "grade-card", "");
    const strong = document.createElement("strong");
    strong.textContent = item.title;
    a.appendChild(strong);
    target.appendChild(a);
  });
}

function renderImageCards(items, targetId, className, includeDescription = false) {
  const target = document.getElementById(targetId);
  if (!target) return;
  if (!items || !items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "New posts will appear here soon.";
    target.appendChild(empty);
    return;
  }
  items.forEach(item => {
    const a = makeLink(item.link, className, "", true);
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title || "Featured content";
    img.loading = "lazy";
    a.appendChild(img);
    if (includeDescription) {
      const content = document.createElement("div");
      content.className = "news-card-content";
      const heading = document.createElement("h3");
      heading.textContent = item.title || "News";
      const description = document.createElement("p");
      description.textContent = item.description || "";
      content.append(heading, description);
      a.appendChild(content);
    } else {
      const title = document.createElement("span");
      title.textContent = item.title || "Read more";
      a.appendChild(title);
    }
    target.appendChild(a);
  });
}

function renderCountdowns() {
  const target = document.getElementById("countdownGrid");
  if (!target) return;
  MANUAL_CONTENT.examCounters.forEach(exam => {
    const card = document.createElement("article");
    card.className = "countdown-card";
    const heading = document.createElement("h3");
    heading.textContent = exam.title;
    const timer = document.createElement("div");
    timer.className = "countdown-values";
    timer.setAttribute("aria-live", "off");
    const cells = ["Days", "Hours", "Minutes", "Seconds"].map(unit => {
      const cell = document.createElement("div");
      cell.className = "countdown-unit";
      const number = document.createElement("strong");
      number.textContent = "0";
      const caption = document.createElement("span");
      caption.textContent = unit;
      cell.append(number, caption);
      timer.appendChild(cell);
      return number;
    });
    card.append(heading, timer);
    target.appendChild(card);

    const update = () => {
      // Date strings without a timezone are interpreted in the visitor's local time.
      const remaining = new Date(exam.date).getTime() - Date.now();
      if (!Number.isFinite(remaining)) {
        cells.forEach(cell => cell.textContent = "--");
        heading.textContent = exam.title + " — set a valid date in script.js";
        return;
      }
      if (remaining <= 0) {
        cells.forEach(cell => cell.textContent = "00");
        heading.textContent = exam.title + " — Exam started";
        return;
      }
      let seconds = Math.floor(remaining / 1000);
      const days = Math.floor(seconds / 86400); seconds %= 86400;
      const hours = Math.floor(seconds / 3600); seconds %= 3600;
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      [days, hours, minutes, secs].forEach((value, i) => {
        cells[i].textContent = String(value).padStart(2, "0");
      });
    };
    update();
    window.setInterval(update, 1000);
  });
}

function renderResults() {
  const target = document.getElementById("resultsGrid");
  if (!target) return;
  MANUAL_CONTENT.results.forEach(item => {
    target.appendChild(makeLink(item.link, "result-button", item.title, true));
  });
}
      
function applySiteLinks() {
  const links = [
    ["homeLink", SITE_LINKS.home], ["footerHomeLink", SITE_LINKS.home],
    ["aboutLink", SITE_LINKS.about], ["footerAboutLink", SITE_LINKS.about],
    ["contactLink", SITE_LINKS.contact], ["footerContactLink", SITE_LINKS.contact],
    ["whatsappButton", SITE_LINKS.whatsapp], ["telegramButton", SITE_LINKS.telegram],
    ["postAdsButton", SITE_LINKS.postAds], ["findTeacherButton", SITE_LINKS.findTeachers],
    ["moreAdsButton", SITE_LINKS.moreAds],
    ["appDownloadButton", SITE_LINKS.appDownload],
    ["discoveryButton", SITE_LINKS.discovery]
  ];
  links.forEach(([id, url]) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.href = url || "#";
    if (url && /^https?:\/\//i.test(url)) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    if (!url || url === "#") {
      element.addEventListener("click", event => {
        event.preventDefault();
        alert("Add your link in SITE_LINKS near the top of script.js.");
      });
    }
  });
}

function setupLanguageToggle() {
  let currentLanguage = "en";
  const toggle = document.getElementById("languageToggle");
  function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-si]").forEach(element => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll("[data-placeholder-en][data-placeholder-si]").forEach(element => {
      element.placeholder = element.getAttribute("data-placeholder-" + language);
      element.setAttribute("aria-label", element.placeholder);
    });
    if (toggle) toggle.textContent = language === "en" ? "සිංහල" : "English";
  }
  if (toggle) toggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "si" : "en"));
  setLanguage("en");
}

function setupSearch() {
  const form = document.getElementById("siteSearch");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("searchInput");
    const query = input.value.trim();
    if (!query) { input.focus(); return; }
    if (!SITE_LINKS.search || SITE_LINKS.search === "#") {
      alert("Add your search page URL in SITE_LINKS in script.js.");
      return;
    }
    window.location.href = SITE_LINKS.search + "?q=" + encodeURIComponent(query);
  });
}

renderVideo();
renderExamPaths();
renderGrades();
renderImageCards(MANUAL_CONTENT.teacher, "teacherGrid", "teacher-card");
renderCountdowns();
renderResults();
renderImageCards(MANUAL_CONTENT.news, "newsGrid", "news-card", true);
renderImageCards(MANUAL_CONTENT.mysteriousWorld, "mysteriousWorldGrid", "feature-post-card");
renderImageCards(MANUAL_CONTENT.mysteriousUniverse, "mysteriousUniverseGrid", "feature-post-card");
applySiteLinks();
setupLanguageToggle();
setupSearch();
