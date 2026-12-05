const IMAGE = {
  hero: "./assets/botanical-01.webp"
};
const navItems = [
  ["home", "/", "Home", "শুরু"],
  ["archive", "/archive.html", "Leaf archive", "পাতার সংগ্রহ"],
  ["atlas", "/atlas.html", "Atlas", "মানচিত্র"],
  ["quiz", "/pata-chino.html", "Pata-Chino", "পাতা-চিনো"],
  ["guide", "/brikkho-ai.html", "Brikkho-AI", "বৃক্ষ-এআই"],
  ["heritage", "/heritage.html", "Literary heritage", "সাহিত্য-ঐতিহ্য"],
  ["about", "/about.html", "About & data", "পরিচিতি ও তথ্য"]
];
const page = document.querySelector("#page-main").dataset.page;
let language = localStorage.getItem("pata-language") || "en";
let plants = [];
let quizId = null;
let quizChoices = [];
let activeChatPlantId = null;
let quizAnswer = null;
let activeAtlasRegion = "all";
let activeCountry = "Bangladesh";

const text = {
  en: {
    top: "A living record of plant knowledge · Bangladesh",
    disclaimer: "Cultural documentation, not medical advice. No treatment guidance is provided.",
    skip: "Skip to content", switch: "বাংলা", brandline: "A field-notes archive of living knowledge",
    home: "Home", archive: "Leaf archive", atlas: "Atlas", quiz: "Pata-Chino", guide: "Brikkho-AI", heritage: "Literary heritage", about: "About & data",
    openArchive: "Browse the archive", tryQuiz: "Try Pata-Chino", explore: "Explore the leaves",
    sample: "Growing archive · plant records", imageNote: "Illustrative artwork · not a source-dataset photograph",
    status: "Prototype metadata · source review in progress", details: "Open field note", close: "Close",
    search: "Search names, families, or leaf traits…", allTopics: "All topics", results: "records",
    noResults: "No matching record yet. Try another name or clear the topic filter.", noTopic: "No species-level entries for this topic have been verified yet.",
    detailsTitle: "Field note", folkContext: "Folk knowledge context", compounds: "Documented compounds", preparation: "Preparation record",
    habitat: "Habitat notes", attribution: "Sources & attribution", pending: "Not yet curated or verified for this prototype.",
    send: "Ask the archive", input: "Ask about a plant or the archive…", sourceOnly: "This local rule-based assistant searches plant-record metadata only; it does not call a model or send your question to an API.",
    question: "What is recorded about Thankuni?", score: "Your score", next: "Next leaf", restart: "Play again",
    allRegions: "All research areas", selectCountry: "Choose a country", download: "Download open data",
    regionPending: "These are research areas named in the proposal, not verified species-by-species occurrence records.",
    globalPending: "Country-level occurrence data is not curated in this prototype.",
    footer: "Built to hold cultural knowledge with care — and to show what is still missing.",
    countLabel: "plant records", back: "Back to the archive"
  },
  bn: {
    top: "উদ্ভিদজ্ঞান ও জীবন্ত ঐতিহ্যের নথি · বাংলাদেশ",
    disclaimer: "সাংস্কৃতিক নথি, চিকিৎসা-পরামর্শ নয়। এখানে কোনো চিকিৎসা নির্দেশনা নেই।",
    skip: "মূল বিষয়বস্তুতে যান", switch: "English", brandline: "জীবন্ত জ্ঞানের মাঠ-নোট সংরক্ষণাগার",
    home: "শুরু", archive: "পাতার সংগ্রহ", atlas: "মানচিত্র", quiz: "পাতা-চিনো", guide: "বৃক্ষ-এআই", heritage: "সাহিত্য-ঐতিহ্য", about: "পরিচিতি ও তথ্য",
    openArchive: "সংগ্রহ ঘুরে দেখুন", tryQuiz: "পাতা-চিনো খেলুন", explore: "পাতাগুলো দেখুন",
    sample: "ক্রমবর্ধমান সংগ্রহ · উদ্ভিদ-নথি", imageNote: "দৃষ্টান্তমূলক চিত্র · মূল ডেটাসেটের ছবি নয়",
    status: "প্রোটোটাইপ তথ্য · উৎস যাচাই চলছে", details: "মাঠ-নোট খুলুন", close: "বন্ধ করুন",
    search: "বাংলা, ইংরেজি, ল্যাটিন নাম বা পরিবার খুঁজুন…", allTopics: "সব বিষয়", results: "টি রেকর্ড",
    noResults: "মিল পাওয়া যায়নি। অন্য নাম দিয়ে খুঁজুন বা বিষয় ফিল্টার সরান।", noTopic: "এই বিষয়ে প্রজাতি-নির্দিষ্ট তথ্য এখনও যাচাই হয়নি।",
    detailsTitle: "মাঠ-নোট", folkContext: "লোকজ জ্ঞানের প্রসঙ্গ", compounds: "নথিভুক্ত যৌগ", preparation: "প্রস্তুতির নথি",
    habitat: "আবাসস্থলের নোট", attribution: "উৎস ও স্বীকৃতি", pending: "এই প্রোটোটাইপে এখনও সংকলিত বা যাচাইকৃত নয়।",
    send: "সংগ্রহকে জিজ্ঞেস করুন", input: "উদ্ভিদ বা সংগ্রহ নিয়ে প্রশ্ন করুন…", sourceOnly: "এই স্থানীয় নিয়মভিত্তিক সহায়ক শুধু উদ্ভিদ-নথির তথ্য খোঁজে; কোনো মডেল বা API-তে প্রশ্ন পাঠায় না।",
    question: "থানকুনি সম্পর্কে কী নথিভুক্ত আছে?", score: "আপনার স্কোর", next: "পরের পাতা", restart: "আবার খেলুন",
    allRegions: "সব গবেষণা-অঞ্চল", selectCountry: "দেশ বেছে নিন", download: "উন্মুক্ত তথ্য ডাউনলোড",
    regionPending: "এগুলো প্রস্তাবে উল্লিখিত গবেষণা-অঞ্চল; প্রজাতি অনুযায়ী উপস্থিতির যাচাইকৃত নথি নয়।",
    globalPending: "এই প্রোটোটাইপে দেশভিত্তিক উপস্থিতির তথ্য সংকলিত হয়নি।",
    footer: "যত্নের সঙ্গে সাংস্কৃতিক জ্ঞান সংরক্ষণ — আর যা এখনও অনুপস্থিত, তাও স্পষ্ট করা।",
    countLabel: "নমুনা রেকর্ড", back: "সংগ্রহে ফিরুন"
  }
};
const t = (key) => text[language][key] || text.en[key] || key;
let bn = language === "bn";
const h = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));

function renderShell() {
  document.documentElement.lang = language === "bn" ? "bn" : "en";
  document.querySelector(".skip-link").textContent = t("skip");
  document.querySelector("#site-header").innerHTML = `
    <div class="topline"><span class="topline-dot"></span>${t("top")}<span class="topline-code">FIELD ARCHIVE · 01</span></div>
    <div class="header-main wrap">
      <a class="brand" href="/" aria-label="Pata Bari home">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M10 35C9 17 21 7 39 8c1 18-8 30-25 30"/><path d="M9 40c7-12 15-20 26-27"/><path d="M13 28l10 1M20 20l10 1M27 13l8 1"/></svg></span>
        <span><span class="brand-name">পাতা বাড়ি <span>/ Pata Bari</span></span><span class="brand-line">${t("brandline")}</span></span>
      </a>
      <button class="lang-toggle" id="lang-toggle" type="button" aria-label="Switch site language">${t("switch")}</button>
    </div>
    <nav class="site-nav wrap" aria-label="Main navigation"><div class="nav-track">${navItems.map(([id,url,en,bengali]) => `<a class="nav-link ${page === id ? "is-active" : ""}" href="${url}" ${page === id ? 'aria-current="page"' : ""}><span>${bn ? bengali : en}</span></a>`).join("")}</div></nav>
    <div class="care-banner wrap"><span class="care-icon" aria-hidden="true">i</span><p>${t("disclaimer")}</p><a href="/about.html#care">${bn ? "নীতি পড়ুন" : "Read our care note"} <span aria-hidden="true">↗</span></a></div>`;
  document.querySelector("#site-footer").innerHTML = `
    <div class="footer-main wrap"><a class="footer-brand" href="/">পাতা বাড়ি <span>/ Pata Bari</span></a><p>${t("footer")}</p><div class="footer-links"><a href="/about.html">${bn ? "পদ্ধতি ও তথ্য" : "Methods & data"}</a><a href="/plants.json" download>JSON</a><a href="/plants.csv" download>CSV</a></div></div>
    <div class="footer-bottom wrap"><span>Bangladesh · বাংলাদেশ</span><span>FAIR × CARE · A living archive, openly documented</span></div>`;
  document.querySelector("#lang-toggle").addEventListener("click", () => {
    language = language === "en" ? "bn" : "en";
    bn = language === "bn";
    localStorage.setItem("pata-language", language);
    render();
  });
}

function intro(eyebrow, title, banglaTitle, description, action = "") {
  return `<section class="page-intro wrap"><div class="eyebrow">${eyebrow}</div><div class="intro-grid"><div><h1>${title}</h1><p class="bn-heading" lang="bn">${banglaTitle}</p></div><div class="intro-side"><p>${description}</p>${action}</div></div><div class="intro-rule"><span>পাতা · ROOTED KNOWLEDGE</span><span>01 / 07</span></div></section>`;
}
function notice(textValue = t("disclaimer")) {
  return `<div class="medical-note"><span class="note-stamp">CARE</span><p>${textValue}</p></div>`;
}
function imageCaption() { return `<p class="image-caption"><span class="caption-mark">✳</span>${t("imageNote")}</p>`; }
function plantCard(p, index = 0) {
  const serial = String(index + 1).padStart(2, "0");
  const label = p.botanicalVerified
    ? (bn ? "নাম ও পাতার বৈশিষ্ট্য সূত্রযুক্ত" : "name & leaf traits sourced")
    : (bn ? "যাচাই বাকি" : "review pending");
  const alt = bn
    ? `${p.nameBn}-এর জন্য দৃষ্টান্তমূলক পাতা-চিত্র; নমুনার আলোকচিত্র নয়`
    : `Illustrative leaf placeholder for ${p.nameEn}; not a specimen or dataset photograph`;
  return `<article class="plant-card" style="--card-delay:${index * 30}ms">
    <button type="button" class="plant-image-button" data-open="${p.id}" aria-label="${t("details")}: ${p.nameEn}"><img src="${p.image}" alt="${alt}" loading="lazy"><span class="image-index">P–${serial}</span></button>
    <div class="plant-card-copy"><div class="card-kicker"><span class="status-dot"></span>${bn ? "উদ্ভিদ নথি" : "PLANT RECORD"}</div><h3 lang="bn">${p.nameBn}</h3><p class="plant-en">${p.nameEn}</p><p class="latin-name">${p.latin}</p><div class="card-meta"><span>${p.family}</span><span class="meta-separator">·</span><span>${label}</span></div><button type="button" class="text-link" data-open="${p.id}">${t("details")} <span aria-hidden="true">↗</span></button></div>
  </article>`;
}
function bindRecordButtons(container = document) {
  container.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => showRecord(button.dataset.open)));
}
function showRecord(id) {
  const p = plants.find(item => item.id === id); if (!p) return;
  document.querySelector("#record-dialog")?.remove();
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const links = (p.sources || []).map(source => {
    try {
      const url = new URL(source.url, window.location.href);
      if (!/^https?:$/.test(url.protocol)) return "";
      const scope = bn ? (source.scopeBn || source.scope) : source.scope;
      return `<li><a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a>${scope ? `<span> — ${escapeHtml(scope)}</span>` : ""}</li>`;
    } catch { return ""; }
  }).filter(Boolean).join("");
  const imageAlt = p.imageType === "placeholder"
    ? `Generic illustrative placeholder for ${p.nameEn}; not a verified species photograph`
    : `Illustrative artwork of ${p.nameEn}; not a source-dataset photograph`;
  const status = bn ? (p.statusBn || p.status) : p.status;
  const preparation = bn ? (p.preparationBn || p.preparation) : p.preparation;
  const habitat = bn ? (p.habitatBn || p.habitat) : p.habitat;
  const sourceNote = bn ? (p.sourceBn || p.source) : p.source;
  document.body.insertAdjacentHTML("beforeend", `<dialog id="record-dialog" class="record-dialog"><button class="dialog-close" type="button" aria-label="${t("close")}">×</button><div class="dialog-image"><img src="${p.image}" alt="${imageAlt}"></div><div class="dialog-copy"><div class="eyebrow">${t("detailsTitle")} · ${status}</div><h2 lang="bn">${p.nameBn}</h2><p class="plant-en">${p.nameEn}</p><p class="latin-name">${p.latin} · ${p.family}</p><div class="detail-block"><h3>${bn ? "পাতার চেনার বৈশিষ্ট্য" : "Leaf description"}</h3><p>${bn ? p.leafBn : p.leafEn}</p></div><div class="detail-block"><h3>${t("folkContext")}</h3><p>${bn ? p.folkBn : p.folkEn}</p></div><div class="detail-block"><h3>${t("compounds")}</h3><p>${p.compounds.length ? p.compounds.join(", ") : t("pending")}</p></div><div class="detail-block"><h3>${t("preparation")}</h3><p>${preparation}</p></div><div class="detail-block"><h3>${t("habitat")}</h3><p>${habitat}</p></div><div class="detail-block source-block"><h3>${t("attribution")}</h3><p>${sourceNote}</p>${links ? `<ul class="source-list">${links}</ul>` : ""}</div>${notice()}</div></dialog>`);
  const dialog = document.querySelector("#record-dialog");
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", ev => { if (ev.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialog.remove());
  dialog.showModal();
}
function homePage() {
  const topPlants = plants.slice(0, 4);
  return `<section class="hero wrap"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-line"></span>AN OPEN FIELD ARCHIVE · বাংলাদেশ</div><h1>Leaves hold<br><em>living memory.</em></h1><p class="hero-bn" lang="bn">পাতায় পাতায়, প্রজন্মের জ্ঞান।</p><p class="hero-deck">A bilingual archive of Bangladesh’s medicinal plant heritage — gathering leaf forms, Bangla names, and the stories that classification alone can’t hold.</p><div class="hero-actions"><a class="button button-primary" href="/archive.html">${t("explore")} <span aria-hidden="true">↗</span></a><a class="button button-outline" href="/pata-chino.html">${t("tryQuiz")} <span aria-hidden="true">→</span></a></div><div class="hero-footnote"><span class="footnote-rule"></span><span>KNOWLEDGE PASSED HAND TO HAND<br><b>নথি · স্মৃতি · স্থান</b></span></div></div><div class="hero-art"><img src="${IMAGE.hero}" alt="Illustrative botanical field-journal artwork; not a source-dataset image"><div class="art-label art-label-one">FIELD NOTES<br><b>BD · 23° 42′ N</b></div><div class="art-label art-label-two">NO. 001<br><b>পাতার স্মৃতি</b></div>${imageCaption()}</div></section>
  <section class="stats-band"><div class="wrap stats-grid"><div class="stat-lead"><span class="eyebrow">THE SOURCE COLLECTIONS</span><p>${bn ? "দুটি উন্মুক্ত পাতার চিত্র-ডেটাসেট এই আর্কাইভের সূচনা।" : "Two open leaf-image datasets form a starting point for this archive."}</p></div><div class="stat"><strong>2,029</strong><span>BDMediLeaves<br>original images</span></div><div class="stat"><strong>1,094</strong><span>Phulpur, Mymensingh<br>original images</span></div><div class="stat"><strong>≤16</strong><span>possible species classes<br>depending on overlap</span></div></div></section>
  <section class="section wrap section-specimens"><div class="section-heading"><div><div class="eyebrow">A FIRST GATHERING · প্রথম সমাবেশ</div><h2>A growing leaf archive</h2><p lang="bn" class="section-bn">পাতার ক্রমবর্ধমান সংগ্রহ</p></div><a class="text-link" href="/archive.html">All field notes <span aria-hidden="true">↗</span></a></div><div class="plant-grid">${topPlants.map(plantCard).join("")}</div><p class="small-note">${bn ? "প্রতিটি চিত্র দৃষ্টান্তমূলক শিল্পকর্ম; মূল ডেটাসেটের ছবি নয়। প্রজাতি-নির্দিষ্ট ব্যবহার, যৌগ ও প্রস্তুতির তথ্য যাচাই না হওয়া পর্যন্ত খালি রাখা হয়েছে।" : "The first four drawings are generated illustrations; added profiles use generic placeholders. None are source-dataset photographs. Unverified uses and preparations remain blank."}</p></section>
  <section class="split-feature"><div class="split-visual"><div class="pressed-leaf" aria-hidden="true">❧</div><span class="visual-serial">DHK · NATORE · SYLHET · CHT</span><span class="visual-caption">A FIELD NOTE IS A PLACE, TOO.</span></div><div class="split-copy"><div class="eyebrow">PLACE IS PART OF THE RECORD</div><h2>Not only what grows.<br><em>Where it is remembered.</em></h2><p>Dhaka’s botanical gardens, Natore’s Oushodhi Gram, the Chittagong Hill Tracts, Sylhet, and rural homesteads shape the proposed research scope. The atlas marks research directions, not a complete botanical survey.</p><a class="text-link" href="/atlas.html">Open the habitat atlas <span aria-hidden="true">↗</span></a></div></section>
  <section class="section wrap home-heritage"><div class="heritage-mark" aria-hidden="true">❧</div><div><div class="eyebrow">A LITERARY HERBARIUM · সাহিত্য-ঐতিহ্য</div><h2>Plants live in stories, too.</h2><p>Khonar Bochon, Rabindranath Tagore, Kazi Nazrul Islam, and the Charaka Samhita are among the textual strands the project will trace. Citations come before quotations; no unverified lines are reproduced here.</p><a class="text-link" href="/heritage.html">Visit the reading room <span aria-hidden="true">↗</span></a></div><div class="heritage-titles"><span>খনার বচন</span><span>রবীন্দ্রনাথ ঠাকুর</span><span>কাজী নজরুল ইসলাম</span><span>चरक संहिता · Charaka Samhita</span></div></section>
  <section class="closing-note wrap"><span class="closing-stamp">CARE</span><div><h2>Knowledge deserves context.</h2><p>Folk knowledge is documented with attribution and care. It is not turned into treatment instructions.</p></div><a class="button button-primary" href="/about.html#care">Read the principles <span aria-hidden="true">↗</span></a></section>`;
}
function archivePage() {
  return `${intro("THE SPECIMEN INDEX · পাতা-নথি", "A name is a beginning.", "নাম থেকেই শুরু", "Search Bangla names, English names, scientific names, families, and documented leaf traits. Unverified cultural-use fields are left open rather than guessed.", `<a class="text-link" href="/about.html#downloads">${t("download")} <span aria-hidden="true">↗</span></a>`)}<section class="wrap archive-tools"><label class="search-field"><span aria-hidden="true">⌕</span><input id="plant-search" type="search" placeholder="${t("search")}" autocomplete="off"><kbd>⌘ K</kbd></label><div class="filter-row"><label for="topic-filter">${bn ? "লোকজ বিষয়" : "Folk topic"}</label><select id="topic-filter"><option value="all">${t("allTopics")}</option>${["cough","skin","diabetes","memory","heart","ulcers"].map(v=>`<option value="${v}">${v[0].toUpperCase()+v.slice(1)}</option>`).join("")}</select><span class="filter-note">${bn ? "বিষয়শ্রেণি প্রস্তাবিত সূচি; প্রজাতিভিত্তিক তথ্য যাচাই বাকি।" : "Planned index only; species-level topic links are unverified."}</span><span class="result-count" id="result-count"></span></div></section><section class="wrap archive-list"><div class="archive-list-head"><div><span class="eyebrow">THE LIVING INDEX · জীবন্ত সূচি</span><h2>${bn ? "সব উদ্ভিদ নথি" : "All plant records"}</h2></div><span class="archive-total">${String(plants.length).padStart(2,"0")} <small>${bn ? "টি নথি" : "PLANTS"}</small></span></div><div class="plant-grid" id="archive-results"></div><p class="archive-empty" id="archive-empty" hidden></p></section><section class="wrap archive-bottom">${notice()}<p class="image-caption"><span class="caption-mark">✳</span>${t("imageNote")}</p></section>`;
}
function paintArchive() {
  const query = (document.querySelector("#plant-search")?.value || "").trim().toLocaleLowerCase();
  const topic = document.querySelector("#topic-filter")?.value || "all";
  const matches = plants.filter(p => {
    const haystack = [p.nameEn, p.nameBn, p.latin, p.family, p.folkEn, p.folkBn, p.leafEn, p.leafBn, ...(p.aliasesEn || []), ...(p.aliasesBn || [])].join(" ").toLocaleLowerCase();
    return haystack.includes(query) && (topic === "all" || (p.topics || []).includes(topic));
  });
  const results = document.querySelector("#archive-results");
  results.innerHTML = matches.map(plantCard).join("");
  bindRecordButtons(results);
  const count = document.querySelector("#result-count");
  count.textContent = `${matches.length} ${t("results")}`;
  const empty = document.querySelector("#archive-empty");
  empty.hidden = matches.length > 0;
  empty.textContent = topic !== "all" ? t("noTopic") : t("noResults");
}
function bindArchive() {
  document.querySelector("#plant-search").addEventListener("input", paintArchive);
  document.querySelector("#topic-filter").addEventListener("change", paintArchive);
  bindRecordButtons();
  paintArchive();
}

const regions = [
  {id:"dhaka",name:"Dhaka",bn:"ঢাকা",detail:"Botanical gardens",detailBn:"উদ্ভিদ উদ্যান",note:"Named as a research area in the proposal. Plant-by-plant observations are not yet linked.",noteBn:"প্রস্তাবে গবেষণা-অঞ্চল হিসেবে উল্লেখ আছে। উদ্ভিদভিত্তিক পর্যবেক্ষণ এখনও যুক্ত হয়নি।"},
  {id:"natore",name:"Natore",bn:"নাটোর",detail:"Oushodhi Gram",detailBn:"ঔষধি গ্রাম",note:"The medicinal-plant village is part of the planned regional atlas; source locations still need curation.",noteBn:"ঔষধি গ্রামটি প্রস্তাবিত আঞ্চলিক মানচিত্রে রয়েছে; উৎস-স্থান এখনও সংকলন বাকি।"},
  {id:"cht",name:"Chittagong Hill Tracts",bn:"পার্বত্য চট্টগ্রাম",detail:"Hill landscapes",detailBn:"পাহাড়ি ভূদৃশ্য",note:"A proposed region of attention. No complete survey is implied.",noteBn:"এটি প্রস্তাবিত গবেষণা-অঞ্চল; কোনো পূর্ণাঙ্গ জরিপের দাবি করা হচ্ছে না।"},
  {id:"sylhet",name:"Sylhet",bn:"সিলেট",detail:"Regional records",detailBn:"আঞ্চলিক নথি",note:"A proposed region of attention. Species-specific records await verification.",noteBn:"এটি প্রস্তাবিত গবেষণা-অঞ্চল; প্রজাতি-নির্দিষ্ট নথি যাচাইয়ের অপেক্ষায়।"},
  {id:"rural",name:"Rural homesteads",bn:"গ্রামীণ বসতভিটা",detail:"Living gardens",detailBn:"জীবন্ত বাগান",note:"Knowledge and plants held in home gardens are part of the research scope; no interviews are represented here.",noteBn:"বাড়ির বাগানে থাকা উদ্ভিদ ও জ্ঞান গবেষণার অংশ; এখানে কোনো সাক্ষাৎকারের প্রতিনিধিত্ব নেই।"}
];
function atlasPage() {
  return `${intro("PLACE & DISTRIBUTION · স্থান ও বিস্তার", "A map made of questions.", "প্রশ্ন দিয়ে গড়া মানচিত্র", "Browse the places named in the research design. This prototype maps areas of inquiry, not verified plant-by-plant occurrences.")}<section class="wrap atlas-layout"><div class="atlas-map-panel"><div class="atlas-map-head"><span class="eyebrow">BANGLADESH · RESEARCH SCOPE</span><span class="map-north">N ↑</span></div><div class="schematic-map" aria-label="Schematic list of research areas, not a geographically precise map"><div class="map-river river-one"></div><div class="map-river river-two"></div><span class="map-label label-dhaka">ঢাকা<br><small>DHAKA</small></span><span class="map-label label-natore">নাটোর<br><small>NATORE</small></span><span class="map-label label-sylhet">সিলেট<br><small>SYLHET</small></span><span class="map-label label-cht">পার্বত্য চট্টগ্রাম<br><small>CHITTAGONG HILL TRACTS</small></span><span class="map-label label-rural">গ্রামীণ বসতভিটা<br><small>RURAL HOMESTEADS</small></span><span class="map-stamp">SCHEMATIC · NOT TO SCALE</span></div><p class="map-disclaimer">${t("regionPending")}</p></div><div class="atlas-notes"><div class="eyebrow">FIELD INDEX · অঞ্চল</div><h2>Where to look</h2><div class="region-list">${regions.map((r,i)=>`<button type="button" class="region-row ${i===0?"selected":""}" data-region="${r.id}"><span class="region-number">0${i+1}</span><span><strong>${bn?r.bn:r.name}</strong><small>${bn?r.detailBn:r.detail}</small></span><span class="row-arrow">↗</span></button>`).join("")}</div><div class="region-detail" id="region-detail"></div></div></section><section class="wrap global-atlas"><div class="global-copy"><div class="eyebrow">BEYOND THE BORDER · সীমানার বাইরে</div><h2>Distribution, with its gaps visible.</h2><p>A country filter is ready for curated occurrence data. Until those records are assembled, the atlas shows coverage status rather than implying a complete global range.</p><label class="country-select-label" for="country-filter">${t("selectCountry")}</label><select id="country-filter"><option>Bangladesh</option><option>India</option><option>Nepal</option><option>Myanmar</option><option>Thailand</option><option>Sri Lanka</option></select><div class="country-status" id="country-status" aria-live="polite"></div></div><div class="globe-card"><div class="globe-orbit orbit-1"></div><div class="globe-orbit orbit-2"></div><div class="globe-disc" aria-label="Country occurrence coverage indicator"><span>🌏</span><i class="globe-dot dot-one"></i><i class="globe-dot dot-two"></i><i class="globe-dot dot-three"></i></div><div class="globe-caption" id="globe-caption">OCCURRENCE DATA<br><b>IN CURATION</b></div></div></section><section class="wrap atlas-footnote"><span class="note-number">01</span><p>Maps are interpretations, not neutral containers. Current image sources lean toward Dhaka and Mymensingh; geographic gaps remain visible rather than being filled by guesswork.</p></section>`;
}
function bindAtlas() {
  const detail = document.querySelector("#region-detail");
  function showRegion(id) {
    const item = regions.find(r => r.id === id) || regions[0]; activeAtlasRegion = id;
    detail.innerHTML = `<span class="detail-pin">FIELD NOTE · ${item.id.toUpperCase()}</span><p>${bn ? item.noteBn : item.note}</p>`;
    document.querySelectorAll(".region-row").forEach(row => row.classList.toggle("selected", row.dataset.region === id));
  }
  document.querySelectorAll(".region-row").forEach(row => row.addEventListener("click", () => showRegion(row.dataset.region)));
  showRegion(activeAtlasRegion === "all" ? "dhaka" : activeAtlasRegion);
  const country = document.querySelector("#country-filter");
  country.value = activeCountry;
  country.addEventListener("change", () => { activeCountry = country.value; renderCountryStatus(); });
  renderCountryStatus();
}
function renderCountryStatus() {
  const status = document.querySelector("#country-status"); if (!status) return;
  const matches = plants.filter(p => (p.globalOccurrences || []).some(record => record.country === activeCountry));
  const emptyState = activeCountry === "Bangladesh"
    ? (bn ? "৫টি গবেষণা-অঞ্চল প্রস্তাবে আছে; প্রজাতিভিত্তিক উপস্থিতি এখনও যুক্ত হয়নি।" : "Five research areas are proposed; species-level occurrences are not yet linked.")
    : (bn ? "এই দেশের জন্য কোনো যাচাইকৃত প্রজাতি-উপস্থিতির নথি সংকলিত হয়নি।" : "No verified species occurrence records for this country are curated yet.");
  const resultNames = matches.length ? matches.map(p => `${p.nameBn} · ${p.latin}`).join("; ") : emptyState;
  status.innerHTML = `<span class="status-dot"></span><strong>${activeCountry}</strong><span><b>${matches.length}</b> ${bn ? "টি যাচাইকৃত উদ্ভিদ-নথি মেলে" : "verified plant records match"} · ${resultNames}</span>`;
  const caption = document.querySelector("#globe-caption");
  if (caption) caption.innerHTML = `${bn ? "নির্বাচিত দেশ" : "SELECTED COUNTRY"}<br><b>${matches.length} ${bn ? "মিল" : "MATCHES"}</b>`;
}

let quizDeck = [];
function chooseQuiz() {
  const eligible = plants.filter(item => item.quizEligible === true);
  const pool = eligible;
  if (!pool.length) { quizId = null; quizChoices = []; quizAnswer = null; return; }
  quizId = pool[Math.floor(Math.random() * pool.length)].id;
  quizAnswer = null;
  const correct = pool.find(item => item.id === quizId);
  const distractors = pool.filter(item => item.id !== quizId).sort(() => Math.random() - 0.5).slice(0, 3);
  quizChoices = [correct, ...distractors].sort(() => Math.random() - 0.5);
}
function quizPage() {
  if (!quizId) chooseQuiz();
  const p = plants.find(item => item.id === quizId) || plants[0];
  const options = quizChoices.length ? quizChoices : [p];
  return `${intro("PATA-CHINO · পাতা-চিনো", "Look closely. What leaf is this?", "পাতাটি দেখে চিনুন", "A small, playful way to notice leaf shapes. This is a learning activity, not an identification tool for collecting or using plants.")}<section class="wrap quiz-wrap"><div class="quiz-card"><div class="quiz-card-head"><span class="eyebrow">FIELD GAME · ROUND 01</span><span class="quiz-difficulty">OBSERVE · মনে রাখুন</span></div><div class="quiz-prompt"><div class="quiz-leaf-image"><img src="${p.image}" alt="Illustrative drawing for the leaf-recognition quiz"><span class="image-index">LEAF STUDY · OBSERVE</span></div><div class="quiz-question"><span class="eyebrow">WHICH LEAF?</span><h2>Can you name this leaf?</h2><p lang="bn">এই পাতাটি চিনতে পারছেন?</p><div class="quiz-options">${options.map((option,i)=>`<button type="button" class="quiz-option" data-answer="${option.id}" ${quizAnswer!==null?"disabled":""}><span class="option-key">${String.fromCharCode(65+i)}</span><span><b lang="bn">${option.nameBn}</b><small>${option.latin}</small></span><span class="option-check">↗</span></button>`).join("")}</div><div class="quiz-feedback" id="quiz-feedback" aria-live="polite">${quizAnswer===null?"":(quizAnswer===p.id?`✓ ${bn?"ঠিক বলেছেন — ":"That’s right — "}${p.nameBn} · ${p.latin}`:`↺ ${bn?"এটি ":"This one is "}${p.nameBn} · ${p.latin}`)+`<br><small>${bn?p.leafBn:p.leafEn}</small>`}</div></div></div><div class="quiz-foot"><span>✳ ${bn?"পাতার গঠন লক্ষ্য করুন":"Notice shape, edge, and texture"}</span><button class="button button-primary" id="next-leaf" type="button">${quizAnswer===null?(bn?"এড়িয়ে যান":"Skip this leaf"):t("next")} <span aria-hidden="true">→</span></button></div></div><aside class="quiz-side"><div class="side-note-number">01</div><h3>Learning by looking.</h3><p>Only the four distinct field-journal illustrations appear in this quiz. New archive entries use generic placeholders and are not treated as identification images.</p><div class="score-box"><span>${t("score")}</span><strong id="quiz-score">${getScore()}</strong><small>correct guesses</small></div></aside></section>`;
}
function getScore() { return Number(localStorage.getItem("pata-score") || 0); }
function bindQuiz() {
  document.querySelectorAll(".quiz-option").forEach(button => button.addEventListener("click", () => {
    if (quizAnswer !== null) return;
    quizAnswer = button.dataset.answer;
    const correct = quizAnswer === quizId;
    if (correct) localStorage.setItem("pata-score", String(getScore()+1));
    document.querySelectorAll(".quiz-option").forEach(option => { option.disabled = true; if (option.dataset.answer === quizId) option.classList.add("correct"); else if (option.dataset.answer === quizAnswer) option.classList.add("incorrect"); });
    const p = plants.find(item=>item.id===quizId);
    document.querySelector("#quiz-feedback").innerHTML = `${correct?"✓": "↺"} ${correct?(bn?"ঠিক বলেছেন — ":"That’s right — "):(bn?"এই পাতাটি ":"This one is ")}${p.nameBn} · ${p.latin}<br><small>${bn?p.leafBn:p.leafEn}</small>`;
    document.querySelector("#quiz-score").textContent = getScore();
    document.querySelector("#next-leaf").textContent = `${t("next")} →`;
  }));
  document.querySelector("#next-leaf").addEventListener("click", () => { chooseQuiz(); render(); window.scrollTo({top:0,behavior:"smooth"}); });
}

function guidePage() {
  const count = new Intl.NumberFormat(bn ? "bn-BD" : "en-US").format(plants.length);
  return `${intro("BRIKKHO-AI · বৃক্ষ-এআই", "Ask the archive.", "সংগ্রহকে জিজ্ঞেস করুন", "A bilingual local guide for plant names, leaf traits, and archive metadata. It does not call a generative model, browse the web, identify photos, or give medical advice.")}<section class="wrap guide-layout"><div class="guide-panel"><div class="guide-head"><div class="guide-avatar">বৃ</div><div><strong>Brikkho-AI</strong><span>LOCAL ARCHIVE SEARCH · NO API</span></div><span class="online-dot" aria-label="Available"></span></div><div class="chat-transcript" id="chat-transcript" aria-live="polite"><div class="chat-date">${bn?"সংগ্রহের নোট":"ARCHIVE NOTES"} · ${count} ${bn?"টি উদ্ভিদ নথি":"PLANT RECORDS"}</div><div class="chat-message bot-message"><span class="message-avatar">বৃ</span><p>${bn?`নমস্কার। ${count}টি স্থানীয় উদ্ভিদ-নথির নাম, শ্রেণিবিন্যাস ও পাতার বৈশিষ্ট্য খুঁজে দিতে পারি। আমি নিয়মভিত্তিক সহায়ক—জেনারেটিভ এআই নই; ছবি শনাক্ত বা চিকিৎসার পরামর্শ দিই না।`:`Hello. I can search ${count} local plant records by name, taxonomy, and leaf traits. I’m a rule-based archive guide—not a generative AI model—and I cannot identify photos or recommend treatment.`}</p></div></div><div class="suggested-questions"><button type="button" data-prompt="${bn?"সব গাছের নাম দেখাও":"List all plants"}">${bn?"সব গাছের নাম":"List plants"}</button><button type="button" data-prompt="${bn?"দন্তুর কিনারার পাতা খুঁজুন":"Find leaves with toothed margins"}">${bn?"দন্তুর পাতা":"Toothed leaves"}</button><button type="button" data-prompt="${bn?"বাসক সম্পর্কে কী লেখা আছে?":"What is recorded about Basak?"}">${bn?"বাসক সম্পর্কে":"About Basak"}</button><button type="button" data-prompt="${bn?"আপনি কি প্রতিকার বলতে পারেন?":"Can you recommend a remedy?"}">${bn?"প্রতিকারের পরামর্শ?":"Remedy advice?"}</button></div><form class="chat-form" id="chat-form"><label class="sr-only" for="chat-input">${t("input")}</label><input id="chat-input" placeholder="${t("input")}" autocomplete="off"><button type="submit" aria-label="${t("send")}">↑</button></form></div><aside class="guide-aside"><div class="guide-leaf-ornament">❧</div><div class="eyebrow">A TRANSPARENT LOCAL GUIDE</div><h2>Small by design.<br><em>Honest by default.</em></h2><p>${t("sourceOnly")}</p><div class="prototype-label"><strong>NO PHOTO CLASSIFIER</strong><span>${bn?"পরীক্ষিত ছবি-শনাক্তকারী নয়":"No tested image classifier"}</span><p>${bn?"এটি পাতার ছবি বিশ্লেষণ করে না; নথির লেখা ও নাম খোঁজে।":"It searches archive text only; it does not analyze uploaded or real-world leaf photos."}</p></div><a class="text-link" href="/about.html#methods">How this archive is curated <span aria-hidden="true">↗</span></a></aside></section>`;
}
function assistantText(value) {
  return String(value || "").normalize("NFKC").toLocaleLowerCase().replace(/[\u2010-\u2015]/g, "-").replace(/\s+/g, " ").trim();
}
function findChatPlant(query) {
  const candidates = plants.flatMap(plant => [
    plant.id, plant.latin,
    ...(plant.nameEn || "").split(/\s*[\/|,;]\s*/),
    ...(plant.nameBn || "").split(/\s*[\/|,;]\s*/),
    ...(plant.aliasesEn || []).flatMap(alias => alias.split(/\s*[\/|,;]\s*/)),
    ...(plant.aliasesBn || []).flatMap(alias => alias.split(/\s*[\/|,;]\s*/))
  ].filter(Boolean).map(alias => ({plant, alias: assistantText(alias)})))
    .filter(item => item.alias.length > 1 && query.includes(item.alias))
    .sort((a, b) => b.alias.length - a.alias.length);
  return candidates[0]?.plant || null;
}
function botAnswer(question) {
  const q = assistantText(question);
  const all = new Intl.NumberFormat(bn ? "bn-BD" : "en-US").format(plants.length);
  if (!q) return bn ? "একটি প্রশ্ন লিখুন—যেমন, ‘সব গাছের নাম দেখাও’ বা কোনো পাতার বৈশিষ্ট্য জিজ্ঞেস করুন।" : "Ask a question, such as “list all plants” or search for a leaf trait.";
  if (/\b(treat|treatment|cure|dose|remedy|medicine|medicinal use|prescri|healing|recommend)\b|চিকিৎসা|ওষুধ|প্রতিকার|ডোজ|খাওয়া|খেতে|রোগ সার|ব্যবহার/.test(q))
    return bn ? "আমি কোনো প্রতিকার, ডোজ বা চিকিৎসার পরামর্শ দিতে পারি না। এই আর্কাইভে প্রজাতি-নির্দিষ্ট ঔষধি ব্যবহার যাচাই করা হয়নি; সাংস্কৃতিক নথি চিকিৎসা-নির্দেশনা নয়। স্বাস্থ্যগত প্রশ্নে যোগ্য স্বাস্থ্য-পেশাজীবীর সঙ্গে কথা বলুন।" : "I can’t recommend a remedy, dose, or treatment. Species-level medicinal uses have not been verified in this archive; cultural documentation is not medical guidance. Please consult a qualified health professional for health concerns.";
  if (/compound|phytochemical|active ingredient|যৌগ|উপাদান/.test(q))
    return bn ? "এই নথিগুলোতে সক্রিয় যৌগের তথ্য এখনও সংকলিত বা যাচাইকৃত নয়; সহায়কটি যৌগ অনুমান করে যোগ করবে না।" : "Active-compound data has not yet been curated or verified for these records. The guide will not infer or invent compounds.";
  if (/\b(how many|count|number of|total)\b|কত|সংখ্যা/.test(q) && /plant|record|leaf|archive|উদ্ভিদ|নথি|পাতা|সংগ্রহ/.test(q))
    return bn ? `সংগ্রহে ${all}টি উদ্ভিদ-নথি আছে। প্রতিটি রেকর্ডে নাম, শ্রেণিবিন্যাস, পাতার বর্ণনা এবং যাচাইয়ের অবস্থা দেখুন।` : `The archive contains ${all} plant records. Each record shows names, taxonomy, a leaf description, and its verification status.`;
  if (/\b(list|show all|all plants|what plants|which plants|plant names)\b|সব (গাছ|উদ্ভিদ|পাতা)|নামগুলো|উদ্ভিদের নাম/.test(q)) {
    const names = plants.map(p => bn ? `${p.nameBn} (${p.nameEn})` : p.nameEn).join(bn ? "; " : "; ");
    return bn ? `${all}টি নথি: ${names}।` : `${all} records: ${names}.`;
  }
  let p = findChatPlant(q);
  const followUp = /\b(it|its|this|that|more|family|scientific name|leaf|source|cite|link)\b|এর|এটি|এটার|তার|পাতা|পরিবার|উৎস|আরও/.test(q);
  if (!p && activeChatPlantId && followUp) p = plants.find(item => item.id === activeChatPlantId) || null;
  if (p) {
    activeChatPlantId = p.id;
    if (/habitat|where|range|distribution|আবাস|কোথায়|অঞ্চল|বিস্তৃতি/.test(q))
      return bn ? `${p.nameBn} (${p.latin})-এর প্রজাতি-নির্দিষ্ট আবাস ও বিস্তৃতির তথ্য এই আর্কাইভে যাচাই করা হয়নি।` : `Species-level habitat and distribution information for ${p.nameEn} (${p.latin}) has not been verified in this archive.`;
    if (/source|cite|link|উৎস|সূত্র/.test(q)) {
      const references = (p.sources || []).map(item => `${item.title} — ${item.url}`).join("; ");
      return bn
        ? `${p.nameBn} নথির নাম, পরিবার ও পাতার বর্ণনার সূত্র: ${references || "এই প্রোটোটাইপ নথির জন্য কোনো বাহ্যিক সূত্র যুক্ত নেই।"} ঔষধি দাবি নয়।`
        : `Sources for the ${p.nameEn} name, family, and leaf description: ${references || "No external references are attached to this prototype record."} These do not support medicinal claims.`;
    }
    if (/use|folk|tradition|ঐতিহ্য|লোকজ|ব্যবহার/.test(q))
      return bn ? `${p.nameBn}-এর জন্য প্রজাতি-নির্দিষ্ট লোকজ বা ঔষধি ব্যবহার এখনও যাচাই করা হয়নি; কোনো চিকিৎসা-দাবি বা প্রস্তুতি দেওয়া হচ্ছে না।` : `Species-level folk or medicinal uses for ${p.nameEn} have not been verified here; no treatment claim or preparation is provided.`;
    const verified = p.botanicalVerified
      ? (bn ? "নাম, পরিবার ও পাতার বৈশিষ্ট্যের জন্য সূত্র যুক্ত আছে; ঔষধি তথ্য আলাদা ভাবে যাচাই বাকি।" : "The name, family, and leaf traits have linked sources; medicinal data remains unverified.")
      : (bn ? "এটি প্রোটোটাইপ নথি; নাম ও পাতার বিবরণ এখনও পর্যালোচনাধীন।" : "This is a prototype record; its name and leaf description are still under review.");
    return bn
      ? `${p.nameBn} — ${p.latin} (${p.family})। পাতার বর্ণনা: ${p.leafBn} ${verified}`
      : `${p.nameEn} (${p.nameBn}) — ${p.latin}, family ${p.family}. Leaf description: ${p.leafEn} ${verified}`;
  }
  const traitSynonyms = {dentate:"toothed",serrate:"toothed",serrated:"toothed",smooth:"entire",unlobed:"entire",oval:"ovate",elliptical:"elliptic"};
  const terms = q.split(/[^a-z0-9\u0980-\u09ff]+/i).filter(word => word.length > 2 && !new Set(["which","what","have","with","these","those","plant","plants","leaf","leaves","the","and","are","has","that","this","show","find","tell","about","please","পাতা","পাতার","কোন","কোনো","গুলো","উদ্ভিদ","গাছ"]).has(word)).map(word => traitSynonyms[word] || word);
  if (terms.length) {
    const matches = plants.filter(item => terms.some(term => `${assistantText(item.leafEn)} ${assistantText(item.leafBn)}`.includes(term)));
    if (matches.length) {
      const names = matches.map(item => bn ? item.nameBn : item.nameEn).join(bn ? "، " : ", ");
      return bn ? `এই বৈশিষ্ট্যের সঙ্গে মেলে এমন নথি: ${names}। পাতার বিবরণগুলো সংক্ষিপ্ত; বাস্তব উদ্ভিদ শনাক্ত করার জন্য যথেষ্ট নয়।` : `Records matching those leaf-description words: ${names}. These short notes are not sufficient to identify a real-world plant.`;
    }
  }
  if (/source|data|archive|উৎস|তথ্য|সংগ্রহ/.test(q))
    return bn ? `এখানে ${all}টি স্থানীয় নথির নাম, পরিবার ও পাতার বর্ণনা খোঁজা যায়। প্রতিটি নতুন উদ্ভিদ-প্রোফাইলে সূত্রের লিংক আছে; JSON ও CSV পরিচিতি ও তথ্য পাতায় পাওয়া যায়।` : `I search ${all} local records for names, families, and leaf descriptions. New botanical profiles link to sources; JSON and CSV downloads are on About & Data.`;
  if (/\b(help|what can you do|how to use)\b|সাহায্য|কি করতে|কী করতে|কীভাবে/.test(q))
    return bn ? "বাংলা বা ইংরেজি নাম, বৈজ্ঞানিক নাম, পরিবার, পাতার বৈশিষ্ট্য, মোট নথি বা সূত্র জিজ্ঞেস করুন। আমি ওয়েব খুঁজি না, ছবি শ্রেণিবিন্যাস করি না, চিকিৎসা পরামর্শ দিই না।" : "Ask about Bangla or English names, scientific names, families, leaf traits, record counts, or sources. I do not browse the web, classify photos, or give medical advice.";
  return bn ? "আমি স্থানীয় উদ্ভিদ-নথির নাম, শ্রেণিবিন্যাস ও সংক্ষিপ্ত পাতার বর্ণনা খুঁজতে পারি। কোনো গাছ সম্পর্কে জানতে তার বাংলা, ইংরেজি বা বৈজ্ঞানিক নাম লিখুন।" : "I can search local plant names, taxonomy, and short leaf descriptions. Ask about a plant by its Bangla, English, or scientific name.";
}
function bindGuide() {
  const transcript = document.querySelector("#chat-transcript");
  function send(value) {
    const q = value.trim(); if (!q) return;
    const user = document.createElement("div"); user.className="chat-message user-message"; const userText=document.createElement("p"); userText.textContent=q; user.appendChild(userText); transcript.appendChild(user);
    const bot = document.createElement("div"); bot.className="chat-message bot-message"; const avatar=document.createElement("span"); avatar.className="message-avatar"; avatar.textContent="বৃ"; const answer=document.createElement("p"); answer.textContent=botAnswer(q); bot.append(avatar,answer); transcript.appendChild(bot); transcript.scrollTop=transcript.scrollHeight;
  }
  document.querySelector("#chat-form").addEventListener("submit", ev=>{ev.preventDefault(); const input=document.querySelector("#chat-input");send(input.value);input.value="";});
  document.querySelectorAll("[data-prompt]").forEach(button=>button.addEventListener("click",()=>send(button.dataset.prompt)));
}
function heritagePage() {
  const traditions = [
    ["01", "Khonar Bochon", "খনার বচন", "Oral verse and agricultural memory", "A proposed thread for studying vernacular knowledge and the ways plants are named in everyday ecological life."],
    ["02", "Rabindranath Tagore", "রবীন্দ্রনাথ ঠাকুর", "Poetry, essays & nature writing", "Plant references will be indexed with edition-level citations. No quotation is reproduced until wording and context are checked."],
    ["03", "Kazi Nazrul Islam", "কাজী নজরুল ইসলাম", "Poetry & song", "A literary strand for tracing how plants and landscapes travel through poetic language and public memory."],
    ["04", "Charaka Samhita", "চরক সংহিতা", "Classical medical text", "A classical textual tradition, read as historical material — not as contemporary clinical guidance."]
  ];
  return `${intro("THE READING ROOM · পাঠকক্ষ", "A plant can be a word, too.", "উদ্ভিদ কখনো একটি শব্দও", "Literary and oral references place leaves within memory, language, and everyday life. This page marks research paths, not a completed catalogue of quotations.")}<section class="wrap reading-room"><div class="reading-intro"><div class="reading-bigmark">“</div><p>Sources before quotations.<br><em>Context before extraction.</em></p><span>EDITORIAL NOTE · সম্পাদনা-নীতি</span></div><div class="tradition-list">${traditions.map(([num,en,bnName,sub,copy])=>`<article class="tradition-item"><span class="tradition-num">${num}</span><div><div class="eyebrow">${sub}</div><h2>${en}</h2><p class="tradition-bn" lang="bn">${bnName}</p><p>${copy}</p></div><span class="tradition-arrow">↗</span></article>`).join("")}</div></section><section class="wrap heritage-method"><div><div class="eyebrow">HOW WE READ · পাঠপদ্ধতি</div><h2>More than a name in a text.</h2><p>Each reference should carry a traceable edition or source, a clear translation note where relevant, and the surrounding context. Short copyrighted quotations are used only with scholarly purpose and careful attribution.</p></div><div class="method-stamp"><span>01</span><b>TEXT<br>→ PLACE<br>→ PLANT</b><small>NOT A PRESCRIPTION</small></div></section><section class="wrap heritage-links"><a href="/about.html#sources">Sources &amp; references <span>↗</span></a><a href="/archive.html">Return to the leaf archive <span>↗</span></a></section>`;
}
function aboutPage() {
  return `${intro("ABOUT THIS ARCHIVE · আর্কাইভ পরিচিতি", "An archive is an argument.", "আর্কাইভও এক ধরনের বক্তব্য", "Pata Bari makes its selection choices and gaps visible. The prototype brings plant images, cultural context, place, and open data into one bilingual public record.", `<a class="button button-outline" href="/plants.json" download>JSON <span aria-hidden="true">↓</span></a> <a class="button button-outline" href="/plants.csv" download>CSV <span aria-hidden="true">↓</span></a>`)}<section class="wrap about-lead" id="methods"><div class="about-index">01<br><span>METHOD</span></div><div class="about-copy"><div class="eyebrow">CURATION · সংকলন</div><h2>From image class to cultural record.</h2><p>Machine-learning leaf datasets provide an image starting point. Each selected image can be linked to a Bangla name, botanical name and family, carefully sourced ethnobotanical notes, literature, and place — with uncertainty recorded instead of hidden.</p><div class="method-steps"><div><b>01</b><span>Find &amp; cite<br><small>Keep source provenance attached.</small></span></div><div><b>02</b><span>Translate with care<br><small>Keep Bangla names visible.</small></span></div><div><b>03</b><span>Document the gaps<br><small>Do not infer missing evidence.</small></span></div></div></div></section><section class="dataset-section" id="sources"><div class="wrap"><div class="section-heading"><div><div class="eyebrow">SOURCE MATERIAL · উৎস-উপাদান</div><h2>Start with what is open.</h2></div><p>Dataset counts below are from the project proposal. Added profiles link botanical sources for names, families, and leaf traits; traditional-use, compound, preparation, and distribution fields remain uncurated.</p></div><div class="dataset-cards"><article class="dataset-card"><span class="dataset-label">IMAGE DATASET · 01</span><strong>BDMediLeaves</strong><p>2,029 original leaf images of ten Bangladeshi medicinal plants (proposal-reported).</p><a href="https://data.mendeley.com/datasets/gk5x6k8xr5" target="_blank" rel="noreferrer">Islam et al. (2023) · Data link ↗</a></article><article class="dataset-card"><span class="dataset-label">IMAGE DATASET · 02</span><strong>Phulpur, Mymensingh</strong><p>1,094 original leaf images across six species classes, photographed in natural conditions. CC BY 4.0 (proposal-reported).</p><a href="https://doi.org/10.17632/skvrd2s9gg.1" target="_blank" rel="noreferrer">Tanim (2025) · DOI ↗</a></article><article class="dataset-card"><span class="dataset-label">REFERENCE WORK</span><strong>Medicinal plants of Bangladesh</strong><p>Standard reference selected by the project for checking ethnobotanical claims.</p><span>Yusuf et al. (2009) · BCSIR Laboratories</span></article></div><p class="small-note">The first four drawings are generated illustrations; added profiles use labeled generic placeholders from the earlier project. None are source-dataset photographs or validated identification images.</p></div></section><section class="wrap data-principles" id="care"><div class="principle-heading"><div class="eyebrow">FAIR × CARE · DATA PRINCIPLES</div><h2>Open, but not careless.</h2><p>FAIR encourages data that can be found, accessed, connected, and reused. CARE asks who benefits and how collective interests, attribution, and responsibilities are respected.</p></div><div class="principle-cards"><article><span>F</span><h3>Findable</h3><p>Use stable names, source links, and downloadable files.</p></article><article><span>A</span><h3>Accessible</h3><p>Offer a lightweight, mobile-friendly archive.</p></article><article><span>C</span><h3>Collective benefit</h3><p>Keep local knowledge visible and properly attributed.</p></article><article><span>R</span><h3>Responsibility</h3><p>Do not turn cultural records into treatment instructions.</p></article></div></section><section class="limitations"><div class="wrap limitations-layout"><div><div class="eyebrow">WHAT IS STILL MISSING · সীমাবদ্ধতা</div><h2>Limits are part of the record.</h2></div><ul><li>Source image coverage is geographically weighted toward Dhaka and Mymensingh.</li><li>There has been no direct fieldwork or recorded consultation with healers in this prototype.</li><li>Bangla, English, and Latin names do not always map neatly onto one another.</li><li>Species-level compounds, uses, habitats, and preparation notes still require source-by-source verification.</li><li>Maps are interpretations of available records, not complete surveys.</li></ul></div></section><section class="wrap downloads" id="downloads"><div><div class="eyebrow">OPEN METADATA · উন্মুক্ত তথ্য</div><h2>Take the data with you.</h2><p>${plants.length} plant records in interoperable formats; unknown fields are left blank rather than guessed.</p></div><div class="download-actions"><a class="download-card" href="/plants.json" download><span class="download-icon">{ }</span><span><b>JSON</b><small>plants.json · machine readable</small></span><span class="download-arrow">↓</span></a><a class="download-card" href="/plants.csv" download><span class="download-icon">▤</span><span><b>CSV</b><small>plants.csv · spreadsheet ready</small></span><span class="download-arrow">↓</span></a></div></section><section class="wrap bibliography"><div class="eyebrow">SELECTED REFERENCES · নির্বাচিত সূত্র</div><ol><li>Islam, S. et al. (2023). “BDMediLeaves: A leaf images dataset for Bangladeshi medicinal plants identification.” <em>Data in Brief</em>. <a href="https://doi.org/10.1016/j.dib.2023.109388">DOI ↗</a></li><li>Tanim, S. A. (2025). <em>A dataset of medicinal plant leaves from Bangladesh</em>, Version 1. <a href="https://doi.org/10.17632/skvrd2s9gg.1">DOI ↗</a></li><li>Yusuf, M., Begum, J., Hoque, M. N., &amp; Chowdhury, J. U. (2009). <em>Medicinal plants of Bangladesh</em>, Rev. 2nd ed. BCSIR Laboratories.</li><li>Carroll, S. R. et al. (2020). “The CARE Principles for Indigenous Data Governance.” <em>Data Science Journal</em>, 19(1), 43. <a href="https://doi.org/10.5334/dsj-2020-043">DOI ↗</a></li><li>Wilkinson, M. D. et al. (2016). “The FAIR Guiding Principles for scientific data management and stewardship.” <em>Scientific Data</em>, 3, 160018. <a href="https://doi.org/10.1038/sdata.2016.18">DOI ↗</a></li><li>Risam, R. (2018). <em>New Digital Worlds: Postcolonial Digital Humanities in Theory, Praxis, and Pedagogy.</em> Northwestern University Press.</li><li>UNESCO. (2003). <em>Convention for the Safeguarding of the Intangible Cultural Heritage.</em></li></ol></section>`;
}

function renderPage() {
  const main = document.querySelector("#page-main");
  const views = {home:homePage, archive:archivePage, atlas:atlasPage, quiz:quizPage, guide:guidePage, heritage:heritagePage, about:aboutPage};
  main.innerHTML = (views[page] || homePage)();
  applyBanglaCopy();
  if (page === "archive") bindArchive();
  if (page === "atlas") bindAtlas();
  if (page === "quiz") bindQuiz();
  if (page === "guide") bindGuide();
  if (page === "home") bindRecordButtons(main);
  if (page === "about") document.querySelectorAll("a[href^='#']").forEach(a=>a.addEventListener("click",ev=>{const target=document.querySelector(a.getAttribute("href"));if(target)target.scrollIntoView({behavior:"smooth"});}));
}

function applyBanglaCopy() {
  if (!bn) return;
  const setText = (selector, value, index = 0) => {
    const node = document.querySelectorAll(selector)[index];
    if (node) node.textContent = value;
  };
  const setHTML = (selector, value, index = 0) => {
    const node = document.querySelectorAll(selector)[index];
    if (node) node.innerHTML = value;
  };
  const titles = {
    archive: ["নামই শুরু।", "A name is a beginning."], atlas: ["প্রশ্নে আঁকা মানচিত্র।", "A map made of questions."],
    quiz: ["পাতাটি দেখে চিনুন।", "Look closely. What leaf is this?"], guide: ["সংগ্রহের জানা কথা জিজ্ঞেস করুন।", "Ask what the archive knows."],
    heritage: ["উদ্ভিদ একটি শব্দও হতে পারে।", "A plant can be a word, too."], about: ["আর্কাইভও এক ধরনের বক্তব্য।", "An archive is an argument."]
  };
  if (page !== "home" && titles[page]) {
    setText(".page-intro h1", titles[page][0]);
    setText(".page-intro .bn-heading", titles[page][1]);
    const englishTitle = document.querySelector(".page-intro .bn-heading");
    if (englishTitle) englishTitle.lang = "en";
  }
  const introDescriptions = {
    archive: "বাংলা ও উদ্ভিদবিজ্ঞানের নাম এবং উদ্ভিদ-পরিবার দিয়ে খুঁজুন। প্রতিটি নথিতে কী জানা আছে, আর কোন তথ্যের জন্য আরও যত্নশীল গবেষণা দরকার—দুটিই দেখানো হয়।",
    atlas: "গবেষণা-নকশায় উল্লেখ করা অঞ্চলগুলো ঘুরে দেখুন। এই প্রোটোটাইপ অনুসন্ধানের স্থান দেখায়, প্রজাতিভিত্তিক যাচাইকৃত উপস্থিতি নয়।",
    quiz: "পাতার আকৃতি চিনে দেখার একটি ছোট শেখার খেলা। এটি বাস্তবে উদ্ভিদ সংগ্রহ বা ব্যবহারের জন্য শনাক্তকরণ-সরঞ্জাম নয়।",
    guide: "এই স্থানীয় নিয়মভিত্তিক সহায়ক বাংলা ও ইংরেজি নাম, পাতার বৈশিষ্ট্য ও নথি খোঁজে। এটি জেনারেটিভ মডেল নয়, ছবি শনাক্ত করে না বা চিকিৎসার পরামর্শ দেয় না।",
    heritage: "সাহিত্য ও মৌখিক ঐতিহ্যের সূত্রে পাতা স্মৃতি, ভাষা ও দৈনন্দিন জীবনের অংশ। এখানে গবেষণার পথ চিহ্নিত করা হয়েছে, সম্পূর্ণ উদ্ধৃতি-সূচি নয়।",
    about: "পাতা বাড়ি নিজের নির্বাচন ও সীমাবদ্ধতা স্পষ্ট করে। এই প্রোটোটাইপ উদ্ভিদ-চিত্র, সাংস্কৃতিক প্রসঙ্গ, স্থান ও উন্মুক্ত তথ্যকে একটি দ্বিভাষিক নথিতে আনে।"
  };
  if (introDescriptions[page]) setText(".page-intro .intro-side > p", introDescriptions[page]);

  if (page === "home") {
    setHTML(".hero h1", "পাতায় থাকে<br><em>জীবন্ত স্মৃতি।</em>");
    setText(".hero-bn", "Leaves hold living memory.");
    setText(".hero-deck", "বাংলাদেশের ঔষধি উদ্ভিদ-ঐতিহ্যের দ্বিভাষিক সংরক্ষণাগার—পাতার রূপ, বাংলা নাম ও শ্রেণিবিন্যাসের বাইরের গল্পগুলো একত্রে।");
    setHTML(".hero-footnote span:last-child", "জ্ঞান প্রজন্ম থেকে প্রজন্মে<br><b>নথি · স্মৃতি · স্থান</b>");
    setText(".stat-lead .eyebrow", "উৎস-সংগ্রহ");
    ["BDMediLeaves · মূল চিত্র", "ফুলপুর, ময়মনসিংহ · মূল চিত্র", "সম্ভাব্য প্রজাতি-শ্রেণি · overlap অনুযায়ী"].forEach((value,i)=>setHTML(".stat > span", value, i));
    setText(".section-specimens .section-heading h2", "পাতার ক্রমবর্ধমান সংগ্রহ");
    setText(".section-specimens .section-bn", "A growing leaf archive");
    const bilingual = document.querySelector(".section-specimens .section-bn"); if (bilingual) bilingual.lang = "en";
    setHTML(".section-specimens .text-link", "সব মাঠ-নোট <span aria-hidden=\"true\">↗</span>");
    setText(".section-specimens .small-note", "প্রথম চারটি ছবি দৃষ্টান্তমূলক শিল্পকর্ম; নতুন নথিতে সরল SVG প্লেসহোল্ডার আছে। কোনোটিই মূল ডেটাসেটের আলোকচিত্র নয়। যাচাইহীন ব্যবহার, যৌগ ও প্রস্তুতির তথ্য ফাঁকা রাখা হয়েছে।");
    setText(".split-copy .eyebrow", "স্থানও নথির অংশ");
    setHTML(".split-copy h2", "কোথায় জন্মায় শুধু তা নয়।<br><em>কোথায় স্মৃতিতে থাকে।</em>");
    setText(".split-copy p", "ঢাকার উদ্ভিদ উদ্যান, নাটোরের ঔষধি গ্রাম, পার্বত্য চট্টগ্রাম, সিলেট এবং গ্রামীণ বসতভিটা প্রস্তাবিত গবেষণা-অঞ্চল। মানচিত্রটি গবেষণার দিশা দেখায়, পূর্ণাঙ্গ উদ্ভিদ-জরিপ নয়।");
    setHTML(".split-copy .text-link", "আবাসস্থল মানচিত্র খুলুন <span aria-hidden=\"true\">↗</span>");
    setText(".home-heritage h2", "গল্পের মধ্যেও উদ্ভিদ বেঁচে থাকে।");
    setText(".home-heritage p", "খনার বচন, রবীন্দ্রনাথ ঠাকুর, কাজী নজরুল ইসলাম এবং চরক সংহিতা—প্রকল্পে অনুসন্ধানযোগ্য পাঠ-সূত্র। উদ্ধৃতির আগে সূত্র যাচাই; যাচাইহীন পঙ্‌ক্তি এখানে নেই।");
    setHTML(".home-heritage .text-link", "পাঠকক্ষে যান <span aria-hidden=\"true\">↗</span>");
    setText(".closing-note h2", "জ্ঞানকে প্রসঙ্গসহ বোঝা দরকার।");
    setText(".closing-note p", "লোকজ জ্ঞানের নথিতে স্বীকৃতি ও যত্ন জরুরি; একে চিকিৎসা নির্দেশনায় রূপ দেওয়া হয় না।");
    setHTML(".closing-note .button", "নীতি পড়ুন <span aria-hidden=\"true\">↗</span>");
  } else if (page === "archive") {
    setText(".filter-row label", "লোকজ বিষয়");
    ["কাশি", "ত্বক", "ডায়াবেটিস", "স্মৃতি", "হৃদ্‌যন্ত্র", "আলসার"].forEach((value,i)=>setText("#topic-filter option", value, i+1));
    setText(".filter-note", "এগুলো প্রস্তাবিত সূচি; প্রজাতি-নির্দিষ্ট বিষয়-সংযোগ যাচাই হয়নি।");
    setText(".archive-list-head h2", "নমুনা রেকর্ড");
    setText(".archive-total small", "পাতার নথি");
  } else if (page === "atlas") {
    setText(".atlas-notes h2", "কোথায় খুঁজব");
    setText(".global-copy h2", "বিস্তারের ফাঁকও দৃশ্যমান থাকুক।");
    setText(".global-copy > p", "যাচাইকৃত উপস্থিতির তথ্য যোগ হলে দেশ বেছে ফলাফল দেখা যাবে। ততদিন এই মানচিত্র অসম্পূর্ণতার অবস্থা দেখায়; পূর্ণ বৈশ্বিক বিস্তারের দাবি করে না।");
    setText(".atlas-footnote p", "মানচিত্র নিরপেক্ষ পাত্র নয়—এটি একটি ব্যাখ্যা। বর্তমান ছবির উৎস ঢাকা ও ময়মনসিংহকেন্দ্রিক; অনুমান দিয়ে ভৌগোলিক শূন্যতা পূরণ করা হয়নি।");
  } else if (page === "quiz") {
    setText(".quiz-question h2", "এই পাতার নাম বলতে পারবেন?");
    setText(".quiz-question > p", "Can you name this leaf?");
    const question = document.querySelector(".quiz-question > p"); if (question) question.lang = "en";
    setText(".quiz-side h3", "দেখে দেখে শেখা।");
    setText(".quiz-side > p", "সংগ্রহের কাজ চলাকালে উদ্ভিদগুলো চিত্ররূপে দেখানো হয়েছে। বাস্তব উদ্ভিদ শনাক্তের আগে নির্ভরযোগ্য সূত্র ও স্থানীয় জ্ঞান যাচাই করুন।");
    setText(".score-box small", "সঠিক উত্তর");
  } else if (page === "guide") {
    setText(".guide-aside .eyebrow", "স্বচ্ছ প্রোটোটাইপ");
    setHTML(".guide-aside h2", "ছোট পরিসর।<br><em>সৎ উত্তর।</em>");
    setText(".guide-aside > p", "এই নিয়মভিত্তিক সহায়ক শুধু নমুনা আর্কাইভের তথ্য ব্যবহার করে; এটি বাইরের উৎসে অনুসন্ধান করে না।");
    setText(".prototype-label strong", "অনুকরণভিত্তিক পাতার পরিচয়");
    setText(".guide-aside .text-link", "আর্কাইভ কীভাবে সংকলিত হয়");
  } else if (page === "heritage") {
    setText(".reading-intro p", "উদ্ধৃতির আগে সূত্র। প্রসঙ্গের পরে পাঠ।");
    setText(".reading-intro > span", "সম্পাদনা-নীতি");
    const names = ["খনার বচন", "রবীন্দ্রনাথ ঠাকুর", "কাজী নজরুল ইসলাম", "চরক সংহিতা"];
    const englishNames = ["Khonar Bochon", "Rabindranath Tagore", "Kazi Nazrul Islam", "Charaka Samhita"];
    const themes = ["মৌখিক ছন্দ ও কৃষিস্মৃতি", "কবিতা, প্রবন্ধ ও প্রকৃতি-লেখা", "কবিতা ও গান", "শাস্ত্রীয় চিকিৎসা-গ্রন্থ"];
    const summaries = [
      "লোকজ জ্ঞান এবং দৈনন্দিন পরিবেশে উদ্ভিদের নাম কীভাবে ব্যবহৃত হয়—তা অনুসন্ধানের একটি সূত্র।",
      "উদ্ভিদ-উল্লেখ সংস্করণসহ সূত্রায়িত হবে। শব্দ ও প্রসঙ্গ যাচাই না হওয়া পর্যন্ত কোনো উদ্ধৃতি পুনর্মুদ্রণ করা হবে না।",
      "কবিতার ভাষা ও জনস্মৃতিতে উদ্ভিদ এবং ভূদৃশ্য কীভাবে আসে, তা অনুসন্ধানের সাহিত্যিক সূত্র।",
      "ঐতিহাসিক পাঠ-ঐতিহ্য হিসেবে অধ্যয়ন; সমসাময়িক চিকিৎসা-পরামর্শ হিসেবে নয়।"
    ];
    document.querySelectorAll(".tradition-item h2").forEach((node,i)=>node.textContent=names[i]);
    document.querySelectorAll(".tradition-bn").forEach((node,i)=>{node.textContent=englishNames[i];node.lang="en";});
    document.querySelectorAll(".tradition-item .eyebrow").forEach((node,i)=>node.textContent=themes[i]);
    document.querySelectorAll(".tradition-item p:last-child").forEach((node,i)=>node.textContent=summaries[i]);
    setText(".heritage-method h2", "পাঠের ভেতর একটি নামের চেয়েও বেশি কিছু আছে।");
    setText(".heritage-method p", "প্রতিটি সূত্রে সংস্করণ বা উৎসের সন্ধান, প্রয়োজনমতো অনুবাদ-টীকা এবং মূল প্রসঙ্গ থাকতে হবে। স্বল্প কপিরাইটযুক্ত উদ্ধৃতি কেবল পাণ্ডিত্যপূর্ণ উদ্দেশ্যে, যথাযথ স্বীকৃতিসহ ব্যবহৃত হবে।");
    setHTML(".heritage-links a", "সূত্র ও তথ্যসূত্র <span>↗</span>", 0);
    setHTML(".heritage-links a", "পাতার সংগ্রহে ফিরুন <span>↗</span>", 1);
  } else if (page === "about") {
    setText(".about-copy h2", "চিত্র-শ্রেণি থেকে সাংস্কৃতিক নথিতে।");
    setText(".about-copy > p", "পাতার ছবির ডেটাসেট এই কাজের সূচনা। নির্বাচিত ছবির সঙ্গে বাংলা নাম, উদ্ভিদবৈজ্ঞানিক নাম ও পরিবার, সূত্র-যাচাইকৃত নৃতাত্ত্বিক উদ্ভিদতথ্য, সাহিত্য এবং স্থান যুক্ত করা যায়—অনিশ্চয়তা আড়াল না করে নথিভুক্ত করে।");
    const steps = [["খুঁজুন ও সূত্র দিন", "উৎস-পরিচয় নথির সঙ্গে রাখুন।"], ["যত্নে অনুবাদ করুন", "বাংলা নাম দৃশ্যমান রাখুন।"], ["ফাঁক নথিভুক্ত করুন", "অনুপস্থিত প্রমাণ অনুমান করবেন না।"]];
    document.querySelectorAll(".method-steps span").forEach((node,i)=>{node.innerHTML=`${steps[i][0]}<br><small>${steps[i][1]}</small>`;});
    setText(".dataset-section .section-heading h2", "উন্মুক্ত উৎস দিয়ে শুরু।");
    setText(".dataset-section .section-heading > p", "নিচের ডেটাসেট-সংখ্যা প্রকল্প প্রস্তাব থেকে নেওয়া। এই প্রদর্শনীতে নমুনা শ্রেণিবিন্যাস ও লোকজ ব্যবহারের তথ্য পুরোপুরি যাচাই হয়নি।");
    const datasetCopy = ["বাংলাদেশের ঔষধি উদ্ভিদের দশ শ্রেণির ২,০২৯টি মূল পাতার ছবি (প্রস্তাবে উল্লিখিত)।", "ছয়টি প্রজাতি-শ্রেণির ১,০৯৪টি মূল ছবি; ময়মনসিংহের ফুলপুরে প্রাকৃতিক পরিবেশে তোলা। CC BY 4.0 (প্রস্তাবে উল্লিখিত)।", "লোকজ উদ্ভিদ-ব্যবহারের দাবি যাচাইয়ে প্রকল্পের নির্বাচিত মানক সূত্র।"];
    document.querySelectorAll(".dataset-card p").forEach((node,i)=>node.textContent=datasetCopy[i]);
    setText(".dataset-section .small-note", "প্রথম চারটি ছবি ডিজিটাল শিল্পকর্ম; নতুন উদ্ভিদ-নথিতে আগের প্রকল্পের সরল SVG প্লেসহোল্ডার আছে। কোনো ছবিই মূল ডেটাসেটের আলোকচিত্র বা উদ্ভিদ শনাক্তকরণের প্রমাণ নয়।");
    setText(".principle-heading h2", "উন্মুক্ত, তবে দায়িত্বসহ।");
    setText(".principle-heading p", "FAIR তথ্যকে খুঁজে পাওয়া, ব্যবহার, সংযোগ ও পুনর্ব্যবহার সহজ করে। CARE জানতে চায়—কারা উপকৃত হয় এবং সমষ্টিগত স্বার্থ, স্বীকৃতি ও দায়িত্ব কীভাবে মানা হয়।");
    const principles = [["সহজে খুঁজে পাওয়া যায়", "স্থায়ী নাম, উৎস-লিংক ও ডাউনলোডযোগ্য ফাইল।"], ["প্রবেশযোগ্য", "হালকা ও মোবাইল-উপযোগী আর্কাইভ।"], ["সমষ্টিগত কল্যাণ", "স্থানীয় জ্ঞান দৃশ্যমান ও যথাযথভাবে স্বীকৃত।"], ["দায়িত্ব", "সাংস্কৃতিক নথিকে চিকিৎসা নির্দেশনায় রূপ দেবেন না।"]];
    document.querySelectorAll(".principle-cards article").forEach((node,i)=>{node.querySelector("h3").textContent=principles[i][0];node.querySelector("p").textContent=principles[i][1];});
    setText(".limitations h2", "সীমাবদ্ধতাও নথির অংশ।");
    const limits = ["উৎস-চিত্রে ঢাকা ও ময়মনসিংহ অঞ্চলের প্রতিনিধিত্ব তুলনামূলক বেশি।", "এই প্রোটোটাইপে সরাসরি মাঠকাজ বা নিরাময়কারীদের সঙ্গে নথিভুক্ত পরামর্শ নেই।", "বাংলা, ইংরেজি ও ল্যাটিন নাম সব সময় একে অপরের সঙ্গে সরলভাবে মেলে না।", "প্রজাতি-নির্দিষ্ট যৌগ, ব্যবহার, আবাস ও প্রস্তুতির নোট উৎস ধরে যাচাই করা বাকি।", "মানচিত্র বিদ্যমান নথির ব্যাখ্যা; পূর্ণাঙ্গ জরিপ নয়।"];
    document.querySelectorAll(".limitations li").forEach((node,i)=>node.textContent=limits[i]);
    setText(".downloads h2", "তথ্য সঙ্গে নিয়ে যান।");
    setText(".downloads p", `${plants.length}টি উদ্ভিদ-নথি; অজানা ক্ষেত্র অনুমান না করে ফাঁকা রাখা হয়েছে।`);
  }
  setText(".footer-bottom span:last-child", "FAIR × CARE · উন্মুক্তভাবে নথিভুক্ত জীবন্ত আর্কাইভ");
}

function rewriteLocalPaths() {
  const projectRoot = new URL("./", window.location.href);
  document.querySelectorAll('[href^="/"], [src^="/"]').forEach(node => {
    for (const attribute of ["href", "src"]) {
      const value = node.getAttribute(attribute);
      if (value && value.startsWith("/") && !value.startsWith("//")) {
        const resolved = new URL(value.slice(1), projectRoot);
        node.setAttribute(attribute, `${resolved.pathname}${resolved.search}${resolved.hash}`);
      }
    }
  });
}

function render() {
  renderShell();
  renderPage();
  rewriteLocalPaths();
}
fetch("./plants.json").then(response=>{if(!response.ok)throw new Error("Archive data unavailable");return response.json();}).then(data=>{plants=data;quizDeck=plants.filter(item=>item.quizEligible===true).map(item=>item.id);render();}).catch(()=>{
  document.querySelector("#page-main").innerHTML = `<section class="wrap error-note"><div class="eyebrow">ARCHIVE NOTES</div><h1>We couldn’t open the plant index.</h1><p>Try refreshing this page. The plant data file is available at <a href="./plants.json">plants.json</a>.</p></section>`;
  renderShell();
  rewriteLocalPaths();
});
