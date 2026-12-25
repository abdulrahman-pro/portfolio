/* CV page — language switch + print */
(function () {
  "use strict";

  var I18N = {
    ar: {
      brand: "عبد الرحمن سليمان",
      "nav.process": "طريقة العمل",
      "nav.work": "الأعمال",
      "nav.excel": "إكسل",
      "nav.reports": "تقارير",
      "nav.cv": "السي في",
      "nav.contact": "تواصل",
      "cv.back": "← رجوع للبورتفوليو",
      "cv.print": "اطبع / حمّل PDF",
      "cv.dl.atsAr": "ATS — PDF عربي",
      "cv.dl.atsEn": "ATS — PDF English",
      "cv.dl.docxAr": "ATS — Word عربي",
      "cv.dl.docxEn": "ATS — Word English",
      "cv.dl.xlsx": "بيانات السي في — Excel",
      "cv.dl.atsPage": "نسخة ATS نصية",
      "cv.name": "عبد الرحمن سليمان",
      "cv.role": "مونتير فيديو ومحلل بيانات",
      "cv.meta": "القاهرة، مصر · متاح للعمل عن بُعد",
      "cv.c1l": "الهاتف:",
      "cv.c2l": "الإيميل:",
      "cv.add": "يُضاف",
      "cv.c3": "البورتفوليو: هذه الصفحة",
      "cv.draft": "نسخة مسودة: الخانات المعلَّمة بلون ذهبي لسه محتاجة تأكيد من صاحب العمل (التعليم، أسماء الأدوات).",
      "cv.summary.h": "الملخص المهني",
      "cv.summary.p": "مونتير فيديو ومحلل بيانات. أشتغل على محتوى تعليمي طويل من ٢٨ دقيقة لحد ساعة ونص، ومحتوى سوشيال قصير من ٢٨ لـ ٦٣ ثانية — من استلام فويس العميل للتفريغ وكتابة النصوص والمونتاج والتسليم. وبجانب المونتاج، أبني لوحات إكسل وتقارير تحوّل البيانات لقرار واضح. العربية لغتي الأم، والإنجليزية مستوى A1.",
      "cv.exp.h": "الخبرة والأعمال",
      "cv.j1.t": "مونتير فيديو — مشاريع محتوى تعليمي",
      "cv.j1.w": "يونيو ٢٠٢٦ – ديسمبر ٢٠٢٦ (٦ أشهر)",
      "cv.j2.w": "ديسمبر ٢٠٢٥ – ديسمبر ٢٠٢٦ (سنة)",
      "cv.j1.b1": "إنتاج فيديوهات مراجعة تعليمية كاملة بمقاسات عمودية وأفقية، بكابشنز متزامنة مع الكلام.",
      "cv.j1.b2": "تصميم كروت محتوى وبوكس للمحاضر، ودمج الملزمة كمرجع بصري أثناء الشرح.",
      "cv.j1.b3": "مراجعة بصرية وتقنية ونصية قبل التسليم، مع سجل ملاحظات بالتوقيت والتصحيح.",
      "cv.j2.t": "مونتير محتوى سوشيال — ريلز تسويقية",
            "cv.j2.b1": "ريلز من ٢٨ لـ ٦٣ ثانية بستايل تسويقي: خطوات مرقّمة، نص متحرك، وإيقاع سريع.",
      "cv.j2.b2": "ضبط مقاسات مختلفة لكل منصة (720×1280، 478×850، 1024×1280).",
      "cv.j3.t": "تحليل بيانات وإكسل",
      "cv.j3.w": "نماذج وتقارير",
      "cv.j3.b1": "لوحات مبيعات ومخزون ومصاريف بمعادلات وتنسيق شرطي ورسوم بيانية.",
      "cv.j3.b2": "تقارير مختصرة بملخص تنفيذي وتوصيات قابلة للتنفيذ.",
      "cv.skills.h": "المهارات",
      "cv.s1": "مونتاج وتحرير فيديو", "cv.s1.v": "متقدم",
      "cv.s2": "تفريغ صوتي وكتابة نصوص", "cv.s2.v": "متقدم",
      "cv.s3": "كابشنز وتزامن نص مع الصوت", "cv.s3.v": "متقدم",
      "cv.s4": "تصميم كروت ومحتوى بصري", "cv.s4.v": "متقدم",
      "cv.s5": "Excel — لوحات، معادلات، رسوم", "cv.s5.v": "متقدم",
      "cv.s6": "تحليل بيانات وتقارير", "cv.s6.v": "يُحدَّد",
      "cv.s7": "Word و PowerPoint", "cv.s7.v": "متقدم",
      "cv.s8": "تصميم جرافيك", "cv.s8.v": "متوسط",
      "cv.edu.h": "التعليم",
      "cv.edu.ph": "يُضاف: المؤهل والجامعة وسنة التخرج",
      "cv.edu.line": "طالب — كلية الزراعة، جامعة عين شمس",
      "cv.lang.h": "اللغات",
      "cv.l1": "العربية", "cv.l1.v": "لغة أم",
      "cv.l2": "الإنجليزية", "cv.l2.v": "A1 — مبتدئ",
      "cv.tools.h": "الأدوات",
      "cv.tools.intro": "البرامج اللي بشتغل بيها في كل مرحلة.",
      "cv.tools.edit": "مونتاج",
      "cv.tools.design": "تصميم",
      "cv.tools.office": "أوفيس وتحليل بيانات",
      "cv.tools.audio": "صوت وتفريغ",
      "cv.tools.audio.tool": "تفريغ صوتي تلقائي (Instinct)",
      "cv.tools.delivery": "تسليم ومشاركة",
      "footer.name": "عبد الرحمن سليمان"
    },
    en: {
      brand: "Abdulrahman Suleiman",
      "nav.process": "Process",
      "nav.work": "Work",
      "nav.excel": "Excel",
      "nav.reports": "Reports",
      "nav.cv": "CV",
      "nav.contact": "Contact",
      "cv.back": "← Back to portfolio",
      "cv.print": "Print / save as PDF",
      "cv.dl.atsAr": "ATS - PDF (Arabic)",
      "cv.dl.atsEn": "ATS - PDF (English)",
      "cv.dl.docxAr": "ATS - Word (Arabic)",
      "cv.dl.docxEn": "ATS - Word (English)",
      "cv.dl.xlsx": "CV data - Excel",
      "cv.dl.atsPage": "ATS text version",
      "cv.name": "Abdulrahman Suleiman",
      "cv.role": "Video editor & data analyst",
      "cv.meta": "Cairo, Egypt · Available for remote work",
      "cv.c1l": "Phone:",
      "cv.c2l": "Email:",
      "cv.add": "to be added",
      "cv.c3": "Portfolio: this site",
      "cv.draft": "Draft: fields highlighted in gold still need the owner to confirm them (education, tool names).",
      "cv.summary.h": "Summary",
      "cv.summary.p": "Video editor and data analyst. I work on long educational content from 28 minutes up to 90 minutes, and short social content from 28 to 63 seconds — from the client's voice note through transcription, scripting, editing and delivery. Alongside editing, I build Excel dashboards and reports that turn data into a clear decision. Arabic is my first language; my English is at A1 level.",
      "cv.exp.h": "Experience & work",
      "cv.j1.t": "Video editor — educational content projects",
      "cv.j1.w": "Jun 2026 - Dec 2026 (6 months)",
      "cv.j2.w": "Dec 2025 - Dec 2026 (1 year)",
      "cv.j1.b1": "Full educational revision videos in vertical and landscape formats, with captions synced to speech.",
      "cv.j1.b2": "Content cards, a presenter box, and the handout integrated as a visual reference during the explanation.",
      "cv.j1.b3": "Visual, technical and text review before delivery, with a timestamped notes log.",
      "cv.j2.t": "Social content editor — ad reels",
            "cv.j2.b1": "Reels from 28 to 63 seconds in an ad style: numbered steps, animated text, fast pacing.",
      "cv.j2.b2": "Formats tuned per platform (720×1280, 478×850, 1024×1280).",
      "cv.j3.t": "Data analysis & Excel",
      "cv.j3.w": "Samples & reports",
      "cv.j3.b1": "Sales, inventory and expense dashboards with formulas, conditional formatting and charts.",
      "cv.j3.b2": "Short reports with an executive summary and actionable recommendations.",
      "cv.skills.h": "Skills",
      "cv.s1": "Video editing", "cv.s1.v": "Advanced",
      "cv.s2": "Transcription & scripting", "cv.s2.v": "Advanced",
      "cv.s3": "Captions & text sync", "cv.s3.v": "Advanced",
      "cv.s4": "Content card design", "cv.s4.v": "Advanced",
      "cv.s5": "Excel — dashboards, formulas, charts", "cv.s5.v": "Advanced",
      "cv.s6": "Data analysis & reporting", "cv.s6.v": "to be set",
      "cv.s7": "Word & PowerPoint", "cv.s7.v": "Advanced",
      "cv.s8": "Graphic design", "cv.s8.v": "Intermediate",
      "cv.edu.h": "Education",
      "cv.edu.ph": "to be added: degree, university, graduation year",
      "cv.edu.line": "Student — Faculty of Agriculture, Ain Shams University",
      "cv.lang.h": "Languages",
      "cv.l1": "Arabic", "cv.l1.v": "Native",
      "cv.l2": "English", "cv.l2.v": "A1 — beginner",
      "cv.tools.h": "Tools",
      "cv.tools.intro": "The software I use at each stage.",
      "cv.tools.edit": "Editing",
      "cv.tools.design": "Design",
      "cv.tools.office": "Office & data analysis",
      "cv.tools.audio": "Audio & transcription",
      "cv.tools.audio.tool": "Automatic transcription (Instinct)",
      "cv.tools.delivery": "Delivery & sharing",
      "footer.name": "Abdulrahman Suleiman"
    }
  };

  var TITLES = { ar: "السي في — عبد الرحمن سليمان", en: "CV — Abdulrahman Suleiman" };
  var KEY = "as-lang";
  var lang = "ar";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "ar") lang = saved;
  } catch (e) {}

  function applyLang(next) {
    lang = next;
    var dict = I18N[lang];
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.textContent = lang === "ar" ? "EN" : "ع";
    document.title = TITLES[lang];
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) toggleBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });
  applyLang(lang);

  var printBtn = document.getElementById("printBtn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  if (location.hash === "#print") {
    window.addEventListener("load", function () { setTimeout(function () { window.print(); }, 400); });
  }
})();
