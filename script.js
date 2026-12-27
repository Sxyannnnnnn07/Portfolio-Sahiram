'use strict';

/* ============================================================
   Sahiram Jehha — Portfolio
   Language toggle · Theme · Mobile menu · Animations
   ============================================================ */

const $ = (sel) => document.querySelector(sel);

/* ---------------- Data ---------------- */

const translations = {
  th: {
    "nav.home": "หน้าแรก",
    "nav.about": "เกี่ยวกับผม",
    "nav.skills": "ทักษะ",
    "nav.projects": "ผลงาน",
    "nav.contact": "ติดต่อ",

    "hero.available": "เปิดรับโอกาสและงานใหม่",
    "hero.greeting": "สวัสดีครับ ผมชื่อ",
    "hero.nameLine1": "ซาฮีรัม",
    "hero.nameLine2": "เจ๊ะหะ",
    "hero.roles": ["Frontend Developer", "Backend Developer", "นักศึกษา วิศวะคอม ปี 3"],
    "hero.desc":
      "นักศึกษาวิศวกรรมคอมพิวเตอร์ ชั้นปีที่ 3 มหาวิทยาลัยนราธิวาสราชนครินทร์ ผู้หลงใหลในการพัฒนาเว็บแอปพลิเคชัน รักการออกแบบที่เรียบง่ายแต่ทรงพลัง",
    "hero.ctaWork": "ดูผลงานของผม",
    "hero.ctaContact": "ติดต่อผม",
    "hero.ctaCv": "ดาวน์โหลด CV",
    "hero.chip1": "Frontend",
    "hero.chip2": "Backend",
    "hero.chip3": "Database",

    "term.hint": "พิมพ์ help",
    "term.placeholder": "พิมพ์ help เพื่อดูคำสั่ง...",
    "term.whoamiOut": "ซาฮีรัม เจ๊ะหะ · อายุ 21 · นักศึกษา CE",
    "term.catOut": "frontend · backend · database",
    "term.statusOut": "● open_to_work — เปิดรับงาน",

    "about.tag": "เกี่ยวกับผม",
    "about.title": "เรื่องราวของผม",
    "about.bio":
      "สวัสดีครับ ผม ซาฮีรัม เจ๊ะหะ (ซียัง) อายุ 21 ปี นักศึกษาชั้นปีที่ 3 คณะวิศวกรรมศาสตร์ สาขาวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยนราธิวาสราชนครินทร์ ผมเริ่มต้นเส้นทางการเขียนโค้ดจากความสนใจในเว็บไซต์ และพัฒนาตัวเองอย่างต่อเนื่องผ่านทั้งงานในห้องเรียนและโปรเจกต์ส่วนตัว ผมให้ความสำคัญกับคุณภาพของโค้ดและประสบการณ์ที่ดีของผู้ใช้",
    "about.fNick": "ชื่อเล่น",
    "about.fNickValue": "ซียัง (Siiyang)",
    "about.fAge": "อายุ",
    "about.fAgeValue": "21 ปี",
    "about.fStatus": "สถานะ",
    "about.fStatusValue": "นักศึกษา ปี 3",
    "about.fUni": "มหาวิทยาลัย",
    "about.fUniValue": "มหาวิทยาลัยนราธิวาสราชนครินทร์",
    "about.fMajor": "สาขา",
    "about.fMajorValue": "วิศวกรรมคอมพิวเตอร์",

    "ach.badgeMain": "★ เกียรติประวัติ & การแข่งขัน",
    "ach.badgeRank": "อันดับ 5 / 30 ทีม · ภาคใต้",
    "ach.title": "ผ่านเข้ารอบชิงชนะเลิศระดับประเทศ — สุดยอดทักษะสายสัญญาณ Cabling Contest ปีที่ 14 (2026)",
    "ach.desc":
      "ได้รับรางวัลชนะเลิศอันดับที่ 5 จาก 30 ทีม ในรอบคัดเลือกระดับภาคใต้ การแข่งขัน “สุดยอดทักษะสายสัญญาณ Cabling Contest ปีที่ 14” จัดโดย บริษัท อินเตอร์ลิ้งค์ คอมมิวนิเคชั่น จำกัด (มหาชน) และได้รับคัดเลือกเป็นตัวแทนมหาวิทยาลัยเข้าร่วมการแข่งขันรอบชิงชนะเลิศระดับประเทศ ณ จังหวัดระยอง",
    "ach.fEventLabel": "การแข่งขันระดับประเทศ",
    "ach.fEventValue": "19–21 พ.ย. 2569 · จ.ระยอง",
    "ach.fTeamLabel": "ผู้เข้าแข่งขัน",
    "ach.fTeamValue": "นายซาฮีรัม เจ๊ะหะ · นายอัฟฎอล แลแดสรี",
    "ach.fAdvisorLabel": "อาจารย์ผู้ดูแล",
    "ach.fAdvisorValue": "อ.อาฟีพ จิการะจิ",
    "ach.viewPhotos": "กดดูรูปเพิ่มเติม (7 รูป)",
    "ach.sourceLink": "อ่านข่าวจากเว็บคณะฯ",

    "stats.age": "อายุ (ปี)",
    "stats.projects": "โปรเจกต์",
    "stats.skills": "ทักษะที่ใช้",
    "stats.year": "ชั้นปีการศึกษา",

    "skills.tag": "ทักษะของผม",
    "skills.title": "สิ่งที่ผมถนัด",
    "skills.sub": "สแตกเทคโนโลยีที่ผมใช้ในการพัฒนาเว็บแอปพลิเคชันแบบครบวงจร",
    "skills.frontend": "Frontend",
    "skills.frontendDesc": "สร้างอินเทอร์เฟซที่สวยงาม ตอบสนองทุกอุปกรณ์",
    "skills.backend": "Backend",
    "skills.backendDesc": "พัฒนา API และระบบหลังบ้านให้มีประสิทธิภาพ",
    "skills.database": "ฐานข้อมูล",
    "skills.databaseDesc": "ออกแบบและจัดการข้อมูลอย่างเป็นระบบ",

    "projects.tag": "ผลงานของผม",
    "projects.title": "โปรเจกต์ที่ผมภูมิใจ",
    "projects.sub": "ผลงานบางส่วนที่ผมเคยพัฒนา — คลิกเพื่อเยี่ยมชม",
    "projects.p1": "เว็บร้านขายรองเท้าออนไลน์ ดีไซน์ทันสมัย รองรับการใช้งานบนมือถือ",
    "projects.p2": "เว็บแอปจัดการรายการสิ่งที่ต้องทำ เรียบง่าย ช่วยวางแผนงานได้ทุกวัน",
    "projects.p3": "เว็บแอปพลิเคชันเครื่องมือช่วยเหลือผู้ใช้ระบบปฏิบัติการ Windows",
    "projects.p4": "ร้านแว่นตายุคใหม่ที่ผสานเทคโนโลยีสั่งตัดเลนส์และการลองแว่นตาออนไลน์อัจฉริยะ ค้นหาแว่นคู่ใจที่เข้ากับใบหน้าคุณที่สุดได้แล้ว",
    "projects.p5": "เว็บร้านแฟชั่นที่รับพัฒนาให้ลูกค้า — ดูแลเฉพาะฝั่งหน้าบ้าน (front-end) ทั้งหมด ไม่มีระบบหลังบ้าน ดีไซน์เรียบหรู เน้นประสบการณ์ช้อปปิ้งบนมือถือ",
    "projects.p6": "เว็บแอปพลิเคชันแชทบอท AI คู่หูดูแลชีวิตประจำวัน พัฒนาให้ลูกค้าตามความต้องการ (Client Project) — โดดเด่นด้วยฟีเจอร์ AI Chat Studio สนทนาอัจฉริยะ ติดตามภารกิจรายวัน และระบบสัตว์เลี้ยงเสมือนจริง",
    "projects.client": "★ งานลูกค้า",
    "projects.featured": "★ โปรเจกต์เด่น",
    "projects.view": "เยี่ยมชมโปรเจกต์",

    "contact.tag": "ช่องทางการติดต่อ",
    "contact.title": "พูดคุยกับผมได้เลย",
    "contact.sub": "พร้อมรับทุกคำถาม ข้อเสนอ หรือโอกาสทางงาน — ติดต่อผมได้ทุกช่องทาง",
    "contact.phone": "เบอร์โทรศัพท์",
    "contact.email": "อีเมล",
    "contact.copyLabel": "คัดลอก",
    "toast.copied": "คัดลอกแล้ว: {v}",
    "toast.copyError": "คัดลอกไม่สำเร็จ กรุณาลองใหม่"
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.available": "Open to opportunities",
    "hero.greeting": "Hi, I'm",
    "hero.nameLine1": "SAHIRAM",
    "hero.nameLine2": "JEHHA",
    "hero.roles": ["Frontend Developer", "Backend Developer", "Computer Engineering Student"],
    "hero.desc":
      "A third-year Computer Engineering student at Princess of Naradhiwas University who loves building web applications with clean, simple yet powerful design.",
    "hero.ctaWork": "View my work",
    "hero.ctaContact": "Get in touch",
    "hero.ctaCv": "Download CV",
    "hero.chip1": "Frontend",
    "hero.chip2": "Backend",
    "hero.chip3": "Database",

    "term.hint": "type help",
    "term.placeholder": "Type help for commands...",
    "term.whoamiOut": "Sahiram Jehha · 21 y/o · CE Student",
    "term.catOut": "frontend · backend · database",
    "term.statusOut": "● open_to_work — available",

    "about.tag": "About me",
    "about.title": "My story",
    "about.bio":
      "Hi, I'm Sahiram Jehha (Siiyang), 21 years old. I'm a third-year Computer Engineering student at Princess of Naradhiwas University. My coding journey started from curiosity about websites, and I've been growing steadily through both coursework and personal projects. I care about clean code and great user experience.",
    "about.fNick": "Nickname",
    "about.fNickValue": "Siiyang",
    "about.fAge": "Age",
    "about.fAgeValue": "21 years old",
    "about.fStatus": "Status",
    "about.fStatusValue": "Student, Year 3",
    "about.fUni": "University",
    "about.fUniValue": "Princess of Naradhiwas University",
    "about.fMajor": "Major",
    "about.fMajorValue": "Computer Engineering",

    "ach.badgeMain": "★ Achievement & Competition",
    "ach.badgeRank": "5th / 30 Teams · Southern Region",
    "ach.title": "National Finalist — 14th Cabling Contest 2026 (Network Cabling Skills Competition)",
    "ach.desc":
      "Placed 5th out of 30 teams in the Southern Regional Qualifier of the 14th Cabling Contest organized by Interlink Communication PCL, advancing to represent Princess of Naradhiwas University at the National Finals in Rayong.",
    "ach.fEventLabel": "National Finals",
    "ach.fEventValue": "19–21 Nov 2026 · Rayong",
    "ach.fTeamLabel": "Competitors",
    "ach.fTeamValue": "Sahiram Jehha · Afdon Ladaesari",
    "ach.fAdvisorLabel": "Advisor",
    "ach.fAdvisorValue": "Aj. Afif Jikaraji",
    "ach.viewPhotos": "View More Photos (7)",
    "ach.sourceLink": "Read Faculty News",

    "stats.age": "Age (years)",
    "stats.projects": "Projects",
    "stats.skills": "Skills used",
    "stats.year": "Study year",

    "skills.tag": "My skills",
    "skills.title": "What I'm good at",
    "skills.sub": "The tech stack I use to build full-stack web applications",
    "skills.frontend": "Frontend",
    "skills.frontendDesc": "Building beautiful interfaces that adapt to every device",
    "skills.backend": "Backend",
    "skills.backendDesc": "Building efficient APIs and server-side systems",
    "skills.database": "Database",
    "skills.databaseDesc": "Designing and managing data systematically",

    "projects.tag": "My work",
    "projects.title": "Projects I'm proud of",
    "projects.sub": "Some of the projects I've built — click to visit",
    "projects.p1": "An online sneaker store with a modern, mobile-friendly design",
    "projects.p2": "A simple, clean to-do list app to help you plan your day",
    "projects.p3": "A web-based utility app built for Windows users",
    "projects.p4": "A next-gen eyewear store combining smart lens-ordering technology with an intelligent online virtual try-on — find the perfect pair for your face",
    "projects.p5": "A fashion store website built for a client — front-end only, with no back-office system. Elegant, mobile-first shopping experience",
    "projects.p6": "An AI companion and chatbot web application developed for a client — featuring an intelligent AI Chat Studio, daily task tracking, and an interactive virtual companion pet system",
    "projects.client": "★ Client work",
    "projects.featured": "★ Featured",
    "projects.view": "Visit project",

    "contact.tag": "Contact",
    "contact.title": "Let's talk",
    "contact.sub": "Open to questions, offers or opportunities — reach me on any channel",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.copyLabel": "Copy",
    "toast.copied": "Copied: {v}",
    "toast.copyError": "Couldn't copy. Please try again."
  }
};

/* ---------------- State ---------------- */

let lang = localStorage.getItem("lang") || "th";
let theme = localStorage.getItem("theme") || "dark";

const navbar = $("#navbar");
const navMenu = $("#navMenu");
const menuBtn = $("#menuBtn");
const langBtn = $("#langBtn");
const themeBtn = $("#themeBtn");
const typingEl = $("#typing");
const scrollProgress = $("#scrollProgress");
const backTop = $("#backTop");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
let typeTimer = null;

/* ---------------- Language toggle ---------------- */

function applyLang(nextLang) {
  lang = nextLang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;

  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (t[key] !== undefined) {
      el.setAttribute("aria-label", t[key]);
      if (el.hasAttribute("title")) el.setAttribute("title", t[key]);
    }
  });

  const next = lang === "th" ? "EN" : "ไทย";
  langBtn.textContent = next;
  langBtn.setAttribute("aria-label", lang === "th" ? "Switch to English" : "สลับเป็นภาษาไทย");

  startTyping();
  window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

langBtn.addEventListener("click", () => applyLang(lang === "th" ? "en" : "th"));

/* ---------------- Typing effect ---------------- */

function startTyping() {
  if (!typingEl) return;
  clearTimeout(typeTimer);

  const roles = translations[lang]["hero.roles"];
  let wordIdx = 0;
  let pos = 0;
  let deleting = false;

  function step() {
    const word = roles[wordIdx];
    typingEl.textContent = word.slice(0, pos);

    let delay = deleting ? 38 : 95;
    if (!deleting) {
      pos++;
      if (pos > word.length) {
        deleting = true;
        delay = 1800;
      }
    } else {
      pos--;
      if (pos === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % roles.length;
        delay = 350;
      }
    }
    typeTimer = setTimeout(step, delay);
  }
  step();
}

/* ---------------- Theme toggle ---------------- */

function applyTheme(nextTheme) {
  theme = nextTheme;
  localStorage.setItem("theme", theme);
  document.documentElement.dataset.theme = theme;
  themeBtn.setAttribute("aria-label", theme === "light" ? "เปิดโหมดมืด" : "เปิดโหมดสว่าง");
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", theme === "dark" ? "#0a0a0d" : "#f4f5f7");
  }
}

themeBtn.addEventListener("click", () => applyTheme(theme === "light" ? "dark" : "light"));

/* ---------------- Mobile menu ---------------- */

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "ปิดเมนู" : "เปิดเมนู");
  document.body.style.overflow = open ? "hidden" : "";
}

menuBtn.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) setMenu(false);
});

/* ---------------- Scroll handlers ---------------- */

function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const progress = max > 0 ? (doc.scrollTop / max) * 100 : 0;
  scrollProgress.style.width = progress + "%";

  navbar.classList.toggle("scrolled", doc.scrollTop > 10);
  backTop.classList.toggle("show", doc.scrollTop > 480);
}

window.addEventListener("scroll", onScroll, { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------------- Magnetic buttons & hero parallax ---------------- */

const finePointer = window.matchMedia("(pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = $(".hero");
const heroTerminal = $(".hero-terminal");

if (finePointer && !reduceMotion) {
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `translate(${x * 12}px, ${y * 10}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });

  if (hero && heroTerminal) {
    let parallaxActive = window.innerWidth > 980;
    let raf = null;

    hero.addEventListener("mousemove", (e) => {
      if (!parallaxActive || raf) return;
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        heroTerminal.style.transform = `translate(${x * 12}px, ${y * 10}px)`;
        raf = null;
      });
    });
    hero.addEventListener("mouseleave", () => {
      heroTerminal.style.transform = "";
    });

    window.addEventListener("resize", () => {
      parallaxActive = window.innerWidth > 980;
      if (!parallaxActive) heroTerminal.style.transform = "";
    });
  }
}

/* ---------------- Toast & clipboard utility ---------------- */

const toastEl = $("#toast");
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("Copy failed");
}

window.showToast = showToast;
window.copyText = copyText;

document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
  let resetTimer = null;
  btn.addEventListener("click", async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const val = btn.dataset.copy;
    const t = translations[lang] || translations.th;
    try {
      await copyText(val);
      btn.classList.add("copied");
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => btn.classList.remove("copied"), 1800);
      showToast(t["toast.copied"].replace("{v}", val));
    } catch {
      showToast(t["toast.copyError"]);
    }
  });
});

/* ---------------- Interactive Hero Terminal ---------------- */

(() => {
  const termWindow = $("#termWindow");
  const termBody = $("#termBody");
  const termHistory = $("#termHistory");
  const termForm = $("#termForm");
  const termInput = $("#termInput");
  if (!termWindow || !termBody || !termHistory || !termForm || !termInput) return;

  const cmdLog = [];
  let logCursor = 0;

  const appendLine = (text, cls = "term-out") => {
    const p = document.createElement("p");
    p.className = cls;
    p.textContent = text;
    termHistory.appendChild(p);
  };

  const appendLinkLine = (prefix, label, href, external = false) => {
    const p = document.createElement("p");
    p.className = "term-out";
    if (prefix) p.appendChild(document.createTextNode(prefix + " "));
    const a = document.createElement("a");
    a.className = "term-cmd-link";
    a.href = href;
    a.textContent = label;
    if (external) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    p.appendChild(a);
    termHistory.appendChild(p);
  };

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    cmdLog.push(cmd);
    logCursor = cmdLog.length;

    const lower = cmd.toLowerCase();
    const isEn = lang === "en";

    if (lower === "clear" || lower === "cls") {
      termHistory.innerHTML = "";
      return;
    }

    const echo = document.createElement("p");
    echo.className = "term-line";
    const promptSpan = document.createElement("span");
    promptSpan.className = "prompt";
    promptSpan.textContent = "$";
    echo.appendChild(promptSpan);
    echo.appendChild(document.createTextNode(cmd));
    termHistory.appendChild(echo);

    switch (lower) {
      case "help":
        appendLine(
          isEn
            ? "commands: whoami · skills · projects · contact · cv · theme · lang · clear"
            : "คำสั่งที่ใช้ได้: whoami · skills · projects · contact · cv · theme · lang · clear"
        );
        break;
      case "whoami":
        appendLine(
          isEn
            ? "Sahiram Jehha (Siiyang) · 21 y/o · Year 3 CE @ PNU"
            : "ซาฮีรัม เจ๊ะหะ (ซียัง) · อายุ 21 ปี · วิศวกรรมคอมพิวเตอร์ ปี 3 มนร."
        );
        break;
      case "skills":
        appendLine("Frontend: HTML, CSS, JavaScript");
        appendLine("Backend: Node.js, Next.js, Python, SQL");
        appendLine("Database: MySQL, Supabase, PostgreSQL, MongoDB");
        break;
      case "projects":
        appendLine("1. Jehha Sneaker  2. To-Do List  3. Windows HUP");
        appendLine("4. Baan Waenta    5. FN Fashion (Client)  6. AI Life Buddy (Client)");
        appendLinkLine(isEn ? "Jump to" : "ไปที่ส่วนผลงาน:", "#projects", "#projects");
        break;
      case "contact":
        appendLine("Tel: 098-968-7435 · LINE: yangxd_exe");
        appendLine("Email: sahiramm12345@gmail.com");
        appendLinkLine(isEn ? "Jump to" : "ไปที่ช่องทางติดต่อ:", "#contact", "#contact");
        break;
      case "cv":
        appendLinkLine(isEn ? "Open resume:" : "เปิดหน้า CV:", "cv.html", "cv.html");
        window.location.href = "cv.html";
        break;
      case "theme":
        applyTheme(theme === "light" ? "dark" : "light");
        appendLine(isEn ? `Switched to ${theme} mode` : `สลับเป็นโหมด${theme === "dark" ? "มืด" : "สว่าง"}แล้ว`, "term-out term-ok");
        break;
      case "lang":
        applyLang(lang === "th" ? "en" : "th");
        appendLine(lang === "en" ? "Switched language to English" : "สลับเป็นภาษาไทยแล้ว", "term-out term-ok");
        break;
      default:
        appendLine(
          isEn ? `command not found: ${cmd} (try 'help')` : `ไม่พบคำสั่ง: ${cmd} (ลองพิมพ์ help)`,
          "term-out term-err"
        );
    }

    termBody.scrollTop = termBody.scrollHeight;
  };

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = "";
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (!cmdLog.length) return;
      e.preventDefault();
      logCursor = Math.max(0, logCursor - 1);
      termInput.value = cmdLog[logCursor] || "";
    } else if (e.key === "ArrowDown") {
      if (!cmdLog.length) return;
      e.preventDefault();
      logCursor = Math.min(cmdLog.length, logCursor + 1);
      termInput.value = cmdLog[logCursor] || "";
    }
  });

  termBody.addEventListener("click", (e) => {
    if (!e.target.closest("a")) termInput.focus();
  });

  termWindow.querySelectorAll(".term-chip[data-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      termInput.focus({ preventScroll: true });
    });
  });
})();

/* ---------------- Reveal on scroll ---------------- */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------------- Animated counters ---------------- */

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll(".stat-num[data-count]").forEach((el) => counterObserver.observe(el));

/* ---------------- Active nav link ---------------- */

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

/* ---------------- Achievement Photo Gallery ---------------- */

(() => {
  const modal = $("#galleryModal");
  const imgEl = $("#galleryImg");
  const counterEl = $("#galleryCounter");
  const captionEl = $("#galleryCaption");
  const thumbsEl = $("#galleryThumbs");
  const prevBtn = $("#galleryPrev");
  const nextBtn = $("#galleryNext");
  const closeBtn = $("#galleryClose");
  if (!modal || !imgEl || !thumbsEl) return;

  const photos = [
    {
      src: "assets/achievements/cabling-poster.jpg",
      th: "โปสเตอร์แสดงความยินดี — อันดับที่ 5 จาก 30 ทีม ระดับภาคใต้ Cabling Contest 2026",
      en: "Congratulatory poster — 5th of 30 teams, Southern Regional Cabling Contest 2026"
    },
    {
      src: "assets/achievements/cabling-2.jpg",
      th: "ประกาศผลการแข่งขันรอบคัดเลือกระดับภาคใต้ Cabling Contest #14",
      en: "Southern Regional Qualifier leaderboard — Cabling Contest #14"
    },
    {
      src: "assets/achievements/cabling-7.jpg",
      th: "ทีมตัวแทน ม.นราธิวาสราชนครินทร์ ถ่ายภาพร่วมกับถ้วยรางวัลพระราชทานฯ",
      en: "PNU team with the Royal Trophy at the competition venue"
    },
    {
      src: "assets/achievements/cabling-3.jpg",
      th: "บรรยากาศการแข่งขันลงมือปฏิบัติติดตั้งและเข้าหัวสายสัญญาณจริง",
      en: "Hands-on network cabling and rack installation during the competition"
    },
    {
      src: "assets/achievements/cabling-4.jpg",
      th: "ช่วงปฏิบัติการเข้าหัวสายและทดสอบระบบสายสัญญาณ",
      en: "Cable termination and signal testing session"
    },
    {
      src: "assets/achievements/cabling-5.jpg",
      th: "การทำงานร่วมกันเป็นทีมระหว่างการแข่งขัน",
      en: "Team collaboration during the timed challenge"
    },
    {
      src: "assets/achievements/cabling-6.jpg",
      th: "ภาพรวมสนามแข่งขันทักษะสายสัญญาณ Cabling Contest ปีที่ 14",
      en: "Overview of the 14th Cabling Contest competition hall"
    }
  ];

  let idx = 0;
  let lastFocus = null;

  photos.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "gallery-thumb";
    b.setAttribute("aria-label", `Photo ${i + 1}`);
    const tImg = document.createElement("img");
    tImg.src = p.src;
    tImg.alt = "";
    tImg.loading = "lazy";
    b.appendChild(tImg);
    b.addEventListener("click", () => show(i));
    thumbsEl.appendChild(b);
  });

  function show(nextIdx) {
    idx = (nextIdx + photos.length) % photos.length;
    const item = photos[idx];
    const cap = lang === "en" ? item.en : item.th;
    imgEl.src = item.src;
    imgEl.alt = cap;
    counterEl.textContent = `${idx + 1} / ${photos.length}`;
    captionEl.textContent = cap;
    thumbsEl.querySelectorAll(".gallery-thumb").forEach((t, i) => {
      t.classList.toggle("active", i === idx);
    });
  }

  function open(startIdx = 0) {
    lastFocus = document.activeElement;
    show(startIdx);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-gallery-open]").forEach((el) => {
    el.addEventListener("click", () => open(parseInt(el.dataset.galleryOpen, 10) || 0));
  });
  modal.querySelectorAll("[data-gallery-close]").forEach((el) => el.addEventListener("click", close));
  prevBtn.addEventListener("click", () => show(idx - 1));
  nextBtn.addEventListener("click", () => show(idx + 1));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });

  window.addEventListener("langchange", () => {
    if (modal.classList.contains("open")) show(idx);
  });
})();

/* ---------------- Init ---------------- */

$("#year").textContent = new Date().getFullYear();
applyLang(lang);
applyTheme(theme);
onScroll();
