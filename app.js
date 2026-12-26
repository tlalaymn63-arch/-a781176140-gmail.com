const azkar = {
  morning: [
    { text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", detail: "آية الكرسي", repeat: 1 },
    { text: "اللَّهُ لا إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ، لا تَأْخُذُهُ سِنَةٌ وَلا نَوْمٌ، لَهُ مَا فِي السَّموَاتِ وَمَا فِي الأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلا يُحِيِطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلاَّ بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّموَاتِ وَالأَرْضَ، وَلا يَئُودُهُ حِفْظُهُمَا، وَهُوَ الْعَلِيُّ الْعَظِيمُ", detail: "البقرة: 255 — مرة واحدة", repeat: 1 },
    { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمٍَّدٍ ﷺ نَبِيًّا", detail: "ثلاث مرات", repeat: 3 },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", detail: "مئة مرة", repeat: 100 },
    { text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ", detail: "أربع مرات", repeat: 4 }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", detail: "مرة واحدة", repeat: 1 },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", detail: "مرة واحدة", repeat: 1 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", detail: "ثلاث مرات", repeat: 3 },
    { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ", detail: "مرة واحدة", repeat: 1 }
  ],
  prayer: [
    { text: "أَسْتَغْفِرُ اللَّهَ", detail: "ثلاث مرات", repeat: 3 },
    { text: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", detail: "مرة واحدة", repeat: 1 },
    { text: "سُبْحَانَ اللَّهِ", detail: "33 مرة", repeat: 33 },
    { text: "الْحَمْدُ لِلَّهِ", detail: "33 مرة", repeat: 33 },
    { text: "اللَّهُ أَكْبَرُ", detail: "33 مرة", repeat: 33 }
  ],
  sleep: [
    { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", detail: "مرة واحدة", repeat: 1 },
    { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", detail: "ثلاث مرات", repeat: 3 },
    { text: "سُبْحَانَ اللَّهِ", detail: "33 مرة", repeat: 33 },
    { text: "الْحَمْدُ لِلَّهِ", detail: "33 مرة", repeat: 33 },
    { text: "اللَّهُ أَكْبَرُ", detail: "34 مرة", repeat: 34 }
  ]
};

const titles = {
  morning: "أذكار الصباح",
  evening: "أذكار المساء",
  prayer: "أذكار الصلاة",
  sleep: "أذكار النوم"
};

const heroTexts = {
  morning: "ابدأ يومك بذكر الله",
  evening: "تناغم مع غروب الشمس",
  prayer: "طُمأنينة بين يدي الله",
  sleep: "نام مطمئنًا بذكر الله"
};

let currentCategory = "morning";
let counts = JSON.parse(localStorage.getItem("azkarCounts") || "{}");
let deferredInstallPrompt = null;

const list = document.getElementById("zikrList");
const listTitle = document.getElementById("listTitle");
const greeting = document.getElementById("greeting");
const heroSubtext = document.getElementById("heroSubtext");

function render() {
  list.innerHTML = "";
  azkar[currentCategory].forEach((item, index) => {
    const key = `${currentCategory}-${index}`;
    const count = counts[key] || 0;
    const remaining = Math.max(0, item.repeat - count);
    const card = document.createElement("article");
    card.className = "zikr-card";
    card.dataset.text = item.text;
    card.innerHTML = `
      <div>
        <div class="zikr-text">${item.text}</div>
        <div class="zikr-reference">${item.detail}</div>
      </div>
      <div class="zikr-actions">
        <button class="counter ${remaining === 0 ? "done" : ""}" type="button" aria-label="العد">${remaining}</button>
        <button class="copy-button" type="button" aria-label="نسخ الذكر">
          <svg viewBox="0 0 24 24"><rect x="7" y="7" width="12" height="12" rx="2"></rect><path d="M16 7V5H5v11h2"></path></svg>
        </button>
      </div>`;

    card.querySelector(".counter").addEventListener("click", (event) => {
      const current = counts[key] || 0;
      counts[key] = current + 1 >= item.repeat ? item.repeat : current + 1;
      localStorage.setItem("azkarCounts", JSON.stringify(counts));
      const left = Math.max(0, item.repeat - counts[key]);
      event.currentTarget.textContent = left;
      event.currentTarget.classList.toggle("done", left === 0);
    });

    card.querySelector(".copy-button").addEventListener("click", () => {
      navigator.clipboard.writeText(item.text).then(showToast).catch(showToast);
    });
    list.appendChild(card);
  });
  listTitle.textContent = titles[currentCategory];
  greeting.textContent = titles[currentCategory];
  heroSubtext.textContent = heroTexts[currentCategory];
}

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
}

document.querySelectorAll(".category-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-card").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    render();
  });
});

document.getElementById("resetButton").addEventListener("click", () => {
  azkar[currentCategory].forEach((item, index) => {
    counts[`${currentCategory}-${index}`] = 0;
  });
  localStorage.setItem("azkarCounts", JSON.stringify(counts));
  render();
});

const searchWrap = document.getElementById("searchWrap");
const searchInput = document.getElementById("searchInput");
document.getElementById("searchButton").addEventListener("click", () => {
  searchWrap.classList.toggle("open");
  if (searchWrap.classList.contains("open")) searchInput.focus();
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  document.querySelectorAll(".zikr-card").forEach((card) => {
    card.classList.toggle("hidden", Boolean(query) && !card.dataset.text.includes(query));
  });
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const view = button.dataset.view;
    const quranSection = document.getElementById("quranSection");
    const listSection = document.querySelector(".list-section");
    const categories = document.querySelector(".categories");
    const hero = document.querySelector(".hero");

    if (view === "quran") {
      quranSection.hidden = false;
      listSection.hidden = true;
      categories.hidden = true;
      hero.hidden = true;
      document.getElementById("tasbeehSection").hidden = true;
    } else if (view === "azkar") {
      quranSection.hidden = true;
      listSection.hidden = false;
      categories.hidden = false;
      hero.hidden = false;
      document.getElementById("tasbeehSection").hidden = true;
    } else if (view === "tasbeeh") {
      quranSection.hidden = true;
      listSection.hidden = true;
      categories.hidden = true;
      hero.hidden = true;
      document.getElementById("tasbeehSection").hidden = false;
    } else if (view === "favorites") {
      showToast();
    } else if (view === "settings") {
      installApp();
    }
  });
});

const surahs = [
  "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس",
  "هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه",
  "الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم",
  "لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر",
  "فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق",
  "الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة",
  "الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج",
  "نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس",
  "التكوير","الإنفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد",
  "الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات",
  "القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر",
  "المسد","الإخلاص","الفلق","الناس"
];

const quranList = document.getElementById("quranList");
surahs.forEach((name, index) => {
  const surah = document.createElement("button");
  surah.type = "button";
  surah.className = "surah-card";
  surah.innerHTML = `<span>${index + 1}</span><strong>${name}</strong>`;
  surah.addEventListener("click", () => {
    window.open(`https://quran.com/${index + 1}`, "_blank", "noopener");
  });
  quranList.appendChild(surah);
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

async function installApp() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  } else {
    const toast = document.getElementById("toast");
    toast.textContent = "من المتصفح: اضغط مشاركة ← إضافة للشاشة الرئيسية";
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
      toast.textContent = "تم النسخ";
    }, 2800);
  }
}

const now = new Date();
document.getElementById("gregorianDate").textContent =
  now.toLocaleDateString("ar-EG", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

render();

let tasbeehValue = 0;
const tasbeehCount = document.getElementById("tasbeehCount");
tasbeehCount.addEventListener("click", () => {
  tasbeehValue += 1;
  tasbeehCount.textContent = tasbeehValue;
});

document.getElementById("tasbeehReset").addEventListener("click", () => {
  tasbeehValue = 0;
  tasbeehCount.textContent = "0";
});

document.querySelectorAll(".tasbeeh-options button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tasbeeh-options button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("tasbeehPhrase").textContent = button.dataset.phrase;
  });
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
