/* Portfolio — language switch, media dialog, scroll reveal */
(function () {
  "use strict";

  function initScrollSpy() {
    var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    if (!links.length) return;
    var pairs = links.map(function (a) {
      return { a: a, el: document.querySelector(a.getAttribute('href')) };
    }).filter(function (p) { return p.el; });
    var header = document.querySelector('.site-header');
    var current = null;
    function update() {
      var offset = (header ? header.offsetHeight : 70) + 90;
      var y = window.scrollY + offset;
      var idx = -1;
      pairs.forEach(function (p, i) { if (p.el.offsetTop <= y) idx = i; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = pairs.length - 1;
      var next = idx >= 0 ? pairs[idx].a : null;
      if (next === current) return;
      pairs.forEach(function (p) {
        var on = p.a === next;
        p.a.classList.toggle('is-active', on);
        if (on) { p.a.setAttribute('aria-current', 'true'); } else { p.a.removeAttribute('aria-current'); }
      });
      var nav = document.querySelector('.nav');
      if (next && nav && nav.scrollWidth > nav.clientWidth + 1) {
        next.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      }
      current = next;
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  var I18N = {
    ar: {
      brand: "عبد الرحمن سليمان",
      "nav.process": "طريقة العمل",
      "nav.work": "الأعمال",
      "nav.excel": "إكسل",
      "nav.reports": "تقارير",
      "nav.cv": "السي في",
      "nav.contact": "تواصل",
      "hero.name": "عبد الرحمن سليمان",
      "hero.role": "مونتير فيديو ومحلل بيانات",
      "hero.lede": "من فويس العميل لحد الفيديو النهائي: تفريغ، نصوص، مونتاج، وكابشنز متزامنة. وبجانب المونتاج، لوحات إكسل وتقارير تحوّل الأرقام لقرار.",
      "hero.cta1": "شوف الأعمال",
      "hero.cta2": "السي في",
      "hero.chip1": "فيديو تعليمي كامل لحد ساعة ونص",
      "hero.chip2": "ريلز من ٢٨ لـ ٦٣ ثانية",
      "hero.chip3": "تسليم على Drive أو أي صيغة",
      "process.eyebrow": "طريقة العمل",
      "process.title": "من الصوت لحد الفيديو الجاهز",
      "process.desc": "خمس خطوات ثابتة في كل مشروع، عشان العميل يعرف هو فين في أي وقت.",
      "step1.t": "استلام فويس العميل",
      "step1.d": "الملف الصوتي أو فيديو الشرح، مع أي مراجع ومرفقات وملزمة لو موجودة.",
      "step2.t": "تفريغ صوتي دقيق",
      "step2.d": "تحويل الكلام لنص مكتوب، مع تنظيف التكرار والوقفات والفواصل الزايدة.",
      "step3.t": "كتابة النصوص والتقطيع",
      "step3.d": "تقسيم المحتوى لكروت وأقسام بتوقيتات، وتحديد الكابشن اللي يظهر مع كل كلمة.",
      "step4.t": "المونتاج والتصميم",
      "step4.d": "كروت المحتوى، الصور، البوكس، المؤثرات، وضبط الإيقاع مع الصوت، بمقاس مناسب للمنصة.",
      "step5.t": "التسليم والمراجعة",
      "step5.d": "ملف نهائي بجودة عالية، وتعديلات لحد الرضا، مع سجل ملاحظات واضح بالتوقيت.",
      "process.note": "التسليم على Google Drive أو أي طريقة يطلبها العميل، والملفات الكبيرة تتقسم أو تترفع كملف واحد حسب الطلب.",
      "work.eyebrow": "الأعمال",
      "work.title": "نماذج مختارة",
      "work.desc": "مقاطع قصيرة من شغل حقيقي، لتوضيح الأسلوب في كل نوع. النسخة الكاملة تُبعت عند الطلب.",
      "w1.t": "ريل تسويقي — حل مشكلة سرقة حساب إعلاني",
      "w1.d": "ريل عمودي بستايل سريع: كارت أحمر وأبيض، خطوات مرقّمة، ونص متحرك يوصّل الحل في أقل من دقيقة.",
      "w1.a": "ريلز", "w1.b": "٦٣ ثانية", "w1.c": "720×1280",
      "w2.t": "ريل — الفلوس الورقية هتختفي؟",
      "w2.d": "ريل عمودي على صورة مولّدة وحركة نص، بإيقاع سريع مناسب للسوشيال.",
      "w2.a": "ريلز", "w2.b": "٢٨ ثانية", "w2.c": "478×850",
      "w3.t": "فيديو تعليمي — حقوق الإنسان: الفساد الإداري",
      "w3.d": "كارت محتوى أفقي، بوليتات متزامنة مع الكلام، بوكس المحاضر، والملزمة كمرجع بصري.",
      "w3.a": "تعليمي", "w3.b": "٣٢ ثانية", "w3.c": "1280×720",
      "w4.t": "فيديو مراجعة — نظريات العقد الاجتماعي",
      "w4.d": "كارت سؤال مع صفحة الملزمة وتتبّع بصري للنقاط، بأسلوب مراجعة سريع قبل الامتحان.",
      "w4.a": "مراجعة", "w4.b": "٤٣ ثانية", "w4.c": "1024×1280",
      "common.play": "شاهد المقطع",
      "common.preview": "معاينة",
      "common.download": "تحميل",
      "common.previewPdf": "معاينة PDF",
      "excel.eyebrow": "إكسل وبيانات",
      "excel.title": "نماذج شغل إكسل",
      "excel.desc": "ملفات جاهزة للاستخدام: معادلات، تنسيق شرطي، ورسوم بيانية تتحدّث لوحدها لما الأرقام تتغيّر.",
      "e1.t": "لوحة مبيعات شهرية",
      "e1.d": "مبيعات ١٢ شهر على ٣ قنوات، أهداف شهرية، ونسب تحقيق بتلوين تلقائي مع رسم يقارن الشهر بالهدف.",
      "e2.t": "مخزون وحركة أصناف",
      "e2.d": "رصيد أول المدة + وارد − منصرف، مع تنبيه تلقائي للأصناف اللي وصلت حد إعادة الطلب.",
      "e3.t": "مصاريف شهرية",
      "e3.d": "١٢ بند مصاريف × ١٢ شهر، إجماليات تلقائية، ورسم دائري يوضّح أكبر بنود الصرف.",
      "excel.note": "كل النماذج ببيانات تجريبية لشركة وهمية، ومتاحة للتحميل والتجربة.",
      "reports.eyebrow": "تقارير PDF",
      "reports.title": "نماذج تقارير",
      "reports.desc": "تقرير مختصر يوصّل الخلاصة والقرار المطلوب، مش مجرد أرقام.",
      "r1.t": "تقرير تحليل مبيعات",
      "r1.d": "ملخص تنفيذي، أداء القنوات مقابل الهدف، وتوصيات قابلة للتنفيذ في صفحة واحدة.",
      "r2.t": "تقرير مراجعة محتوى",
      "r2.d": "جدول ملاحظات بالتوقيت والنوع والتصحيح المقترح، وقرارات مطلوبة من العميل، ومنهجية المراجعة.",
      "cvband.t": "السي في الكامل",
      "cvband.d": "المهارات والخبرة في صفحة واحدة، جاهزة للطباعة أو للحفظ كـ PDF.",
      "cvband.b1": "افتح صفحة السي في",
      "cvband.b2": "اطبع / حمّل PDF",
      "contact.eyebrow": "تواصل",
      "contact.t": "تحب تشتغل معايا؟",
      "contact.d": "ابعت تفاصيل المشروع: نوع الفيديو، المدة، والموعد اللي محتاجه.",
      "contact.phone": "اتصال",
      "contact.whatsapp": "واتساب",
      "contact.wa.value": "ابعت رسالة",
      "contact.email": "إيميل",
      "footer.name": "عبد الرحمن سليمان",
      "footer.rights": "جميع الأعمال المعروضة هنا ملك أصحابها."
    },
    en: {
      brand: "Abdulrahman Suleiman",
      "nav.process": "Process",
      "nav.work": "Work",
      "nav.excel": "Excel",
      "nav.reports": "Reports",
      "nav.cv": "CV",
      "nav.contact": "Contact",
      "hero.name": "Abdulrahman Suleiman",
      "hero.role": "Video editor & data analyst",
      "hero.lede": "From the client's voice note to the final cut: transcription, scripting, editing and synced captions. Alongside editing, Excel dashboards and reports that turn numbers into decisions.",
      "hero.cta1": "See the work",
      "hero.cta2": "CV",
      "hero.chip1": "Full lessons up to 90 minutes",
      "hero.chip2": "Reels from 28 to 63 seconds",
      "hero.chip3": "Delivery on Drive or any format",
      "process.eyebrow": "Process",
      "process.title": "From raw audio to a finished video",
      "process.desc": "Five fixed steps on every project, so the client always knows where things stand.",
      "step1.t": "Receive the client's voice note",
      "step1.d": "The audio file or a screen-recorded brief, plus any references, attachments or handouts.",
      "step2.t": "Accurate transcription",
      "step2.d": "Turning speech into clean text, removing repetition, long pauses and filler.",
      "step3.t": "Scripting and segmenting",
      "step3.d": "Splitting the content into timed cards and sections, and setting the caption for each line.",
      "step4.t": "Editing and design",
      "step4.d": "Content cards, images, presenter box, effects, and pacing locked to the voice, sized for the platform.",
      "step5.t": "Delivery and review",
      "step5.d": "A high-quality final file, revisions until it's right, and a clear timestamped notes log.",
      "process.note": "Delivered on Google Drive or any way the client prefers; large files are split or uploaded whole on request.",
      "work.eyebrow": "Work",
      "work.title": "Selected pieces",
      "work.desc": "Short clips from real work, showing the style of each format. Full versions on request.",
      "w1.t": "Ad reel — solving an ad-account theft problem",
      "w1.d": "A fast vertical reel: red and white cards, numbered steps, and animated text that lands the fix in under a minute.",
      "w1.a": "Reels", "w1.b": "63 sec", "w1.c": "720×1280",
      "w2.t": "Reel — will paper money disappear?",
      "w2.d": "A vertical reel built on a generated image and animated type, paced for social.",
      "w2.a": "Reels", "w2.b": "28 sec", "w2.c": "478×850",
      "w3.t": "Educational video — human rights: administrative corruption",
      "w3.d": "A landscape content card with bullets synced to speech, a presenter box, and the handout as visual reference.",
      "w3.a": "Educational", "w3.b": "32 sec", "w3.c": "1280×720",
      "w4.t": "Revision video — social contract theories",
      "w4.d": "A question card with the handout page and visual tracking of each point, built for fast exam revision.",
      "w4.a": "Revision", "w4.b": "43 sec", "w4.c": "1024×1280",
      "common.play": "Play clip",
      "common.preview": "Preview",
      "common.download": "Download",
      "common.previewPdf": "Preview PDF",
      "excel.eyebrow": "Excel & data",
      "excel.title": "Excel samples",
      "excel.desc": "Ready-to-use workbooks: formulas, conditional formatting, and charts that update themselves when the numbers change.",
      "e1.t": "Monthly sales dashboard",
      "e1.d": "Twelve months across three channels, monthly targets, auto-coloured achievement rates and a chart against target.",
      "e2.t": "Inventory movement",
      "e2.d": "Opening stock + received − issued, with automatic alerts for items that hit their reorder point.",
      "e3.t": "Monthly expenses",
      "e3.d": "Twelve cost lines across twelve months, automatic totals, and a pie chart of the biggest spend.",
      "excel.note": "All samples use fictional data for a made-up company, free to download and try.",
      "reports.eyebrow": "PDF reports",
      "reports.title": "Report samples",
      "reports.desc": "A short report that delivers the finding and the decision needed, not just numbers.",
      "r1.t": "Sales analysis report",
      "r1.d": "Executive summary, channel performance against target, and actionable recommendations on one page.",
      "r2.t": "Content review report",
      "r2.d": "A notes table with timecode, type and suggested fix, the decisions needed from the client, and the review method.",
      "cvband.t": "The full CV",
      "cvband.d": "Skills and experience on one page, ready to print or save as PDF.",
      "cvband.b1": "Open the CV page",
      "cvband.b2": "Print / save as PDF",
      "contact.eyebrow": "Contact",
      "contact.t": "Want to work together?",
      "contact.d": "Send the project details: type of video, length, and when you need it.",
      "contact.phone": "Call",
      "contact.whatsapp": "WhatsApp",
      "contact.wa.value": "Send a message",
      "contact.email": "Email",
      "footer.name": "Abdulrahman Suleiman",
      "footer.rights": "All work shown here belongs to its owners."
    }
  };

  var TITLES = {
    ar: "عبد الرحمن سليمان — مونتير فيديو ومحلل بيانات",
    en: "Abdulrahman Suleiman — Video editor & data analyst"
  };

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
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      applyLang(lang === "ar" ? "en" : "ar");
    });
  }
  applyLang(lang);

  /* ---------- media dialog ---------- */
  var dialog = document.getElementById("mediaDialog");
  var dialogBody = document.getElementById("dialogBody");
  var dialogTitle = document.getElementById("dialogTitle");

  function closeDialog() {
    if (!dialog) return;
    dialogBody.innerHTML = "";
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function openVideo(src, title) {
    if (!dialog) return;
    dialogTitle.textContent = title || "";
    dialogBody.innerHTML = "";
    var v = document.createElement("video");
    v.src = src;
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.preload = "metadata";
    dialogBody.appendChild(v);
    dialog.showModal();
  }

  function openImage(src, title) {
    if (!dialog) return;
    dialogTitle.textContent = title || "";
    dialogBody.innerHTML = "";
    var img = document.createElement("img");
    img.src = src;
    img.alt = title || "";
    dialogBody.appendChild(img);
    dialog.showModal();
  }

  document.querySelectorAll("[data-video]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openVideo(btn.getAttribute("data-video"), btn.getAttribute("data-title"));
    });
  });

  document.querySelectorAll("[data-preview]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openImage(btn.getAttribute("data-preview"), btn.getAttribute("data-title"));
    });
  });

  var closeBtn = document.getElementById("dialogClose");
  if (closeBtn) closeBtn.addEventListener("click", closeDialog);
  if (dialog) {
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeDialog();
    });
    dialog.addEventListener("close", function () { dialogBody.innerHTML = ""; });
  }

  /* ---------- scroll reveal ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- nav active state ---------- */
  initScrollSpy();
})();
