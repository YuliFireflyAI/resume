/* ══════════════════════════════════════════════════════════════
   渲染引擎 —— 一般不用改这个文件，改内容请改 data.js
   页面通过 window.PAGE = { dir: "agent", lang: "zh" } 指定
   显示哪个方向、哪种语言。一个页面只显示一个方向。
   ══════════════════════════════════════════════════════════════ */
(function () {
  const { CONFIG, UI, EDU, HONORS, DIRS } = window.RESUME;
  const PAGE = window.PAGE || { dir: "agent", lang: "zh" };
  const lang = PAGE.lang === "en" ? "en" : "zh";
  const d = DIRS.find(x => x.id === PAGE.dir) || DIRS[0];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const p = x => Array.isArray(x) ? x[lang === "en" ? 1 : 0] : x;
  const rich = s => esc(p(s)).replace(/\*\*(.+?)\*\*/g, '<b style="color:var(--ink);font-weight:650">$1</b>');

  const ICONS = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 8.8 21.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .3.3.7 1 .7 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  };

  /* ---------- 头部 ---------- */
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = p(CONFIG.name) + (lang === "en" ? " — " : " · ") + p(d.role);

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", p(CONFIG.name) + " — " + p(d.role));

  $("#brandName").textContent = p(CONFIG.name);
  $("#nameEl").textContent = p(CONFIG.name);
  $("#roleLine").textContent = p(d.role);
  $("#pitch").textContent = p(d.pitch);
  $("#footName").textContent = p(UI.footName);

  const tip = p(UI.copyTip);
  const mk = (icon, text) => `<button class="chip" data-copy="${esc(text)}" title="${esc(tip)}">${icon}<span>${esc(text)}</span></button>`;
  let contacts = mk(ICONS.phone, CONFIG.phone) + mk(ICONS.phone, CONFIG.phone2) + mk(ICONS.mail, CONFIG.email);
  if (CONFIG.github) contacts += `<a class="chip" href="${esc(CONFIG.github)}" target="_blank" rel="noopener">${ICONS.github}<span>GitHub</span></a>`;
  if (CONFIG.homepage) contacts += `<a class="chip" href="${esc(CONFIG.homepage)}" target="_blank" rel="noopener">${ICONS.link}<span>${lang === "en" ? "Website" : "主页"}</span></a>`;
  $("#contacts").innerHTML = contacts;

  $("#stats").innerHTML = d.stats
    .map(s => `<div class="stat"><b>${esc(s.v)}</b><small>${esc(p(s.k))}</small></div>`).join("");

  /* ---------- 正文 ---------- */
  function sectionHTML(key, n) {
    const idx = String(n + 1).padStart(2, "0");
    let body = "";

    if (key === "edu") {
      body = `<div>${d.eduOrder.map(k => {
        const e = EDU[k];
        return `<div class="edu-item"><div class="edu-school">${esc(p(e.school))}</div><div class="edu-major">${esc(p(e.major))}</div><div class="edu-time">${esc(p(e.time))}</div></div>`;
      }).join("")}</div>
      <div class="honors">${HONORS.map(h => `<span class="honor">${esc(p(h))}</span>`).join("")}</div>`;
    }

    if (key === "skills") {
      body = `<div class="skills">${d.skills.map(([lvl, t, desc]) =>
        `<div class="skill"><div class="lvl">${esc(p(lvl))}</div><div class="skill-b"><b>${esc(p(t))}</b><span>${esc(p(desc))}</span></div></div>`
      ).join("")}</div>`;
    }

    if (key === "work") {
      body = d.work.map(w => `<div class="job">
        <div class="job-head"><span class="job-role">${esc(p(w.role))}</span><span class="job-org">${esc(p(w.org))}</span><span class="job-time">${esc(p(w.time))}</span></div>
        <ul class="job-pts">${w.pts.map(x => `<li>${rich(x)}</li>`).join("")}</ul>
      </div>`).join("");
    }

    if (key === "projects") {
      body = d.projects.map((pr, i) => `<article class="proj" data-i="${i}">
        <div class="proj-head" role="button" tabindex="0" aria-expanded="false">
          <div class="proj-main">
            <div class="proj-name">${esc(p(pr.name))}${p(pr.tag) ? `<span class="proj-tag">${esc(p(pr.tag))}</span>` : ""}</div>
            <div class="proj-stack">${esc(pr.stack)}</div>
          </div>
          <div class="caret">${ICONS.chev}</div>
        </div>
        <div class="proj-metrics">${pr.metrics.map(m => `<span class="metric">${esc(p(m))}</span>`).join("")}</div>
        <div class="proj-body"><div class="proj-inner"><ul>${pr.pts.map(x => `<li>${rich(x)}</li>`).join("")}</ul></div></div>
      </article>`).join("");
    }

    if (key === "summary") {
      body = `<ul class="sum-list">${d.summary.map(s => `<li>${rich(s)}</li>`).join("")}</ul>`;
    }

    return `<section class="sec" id="sec-${key}">
      <div class="sec-head"><span class="sec-num">${idx}</span><h2 class="sec-title">${esc(p(UI.sections[key]))}</h2></div>
      ${body}
    </section>`;
  }

  const keys = ["edu", ...d.secOrder];
  const content = $("#content");
  content.innerHTML = keys.map((k, n) => sectionHTML(k, n)).join("");
  content.classList.add("fade");

  $("#dots").innerHTML = keys
    .map(k => `<button class="dot" data-to="sec-${k}"><span>${esc(p(UI.sections[k]))}</span></button>`).join("");

  /* ---------- 交互 ---------- */
  document.querySelectorAll(".proj").forEach(el => {
    const head = $(".proj-head", el), body = $(".proj-body", el);
    const toggle = () => {
      const open = el.classList.toggle("open");
      head.setAttribute("aria-expanded", open);
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    };
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });

  $("#dots").addEventListener("click", e => {
    const dot = e.target.closest(".dot");
    if (dot) document.getElementById(dot.dataset.to)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        document.querySelectorAll(".dot").forEach(x => x.classList.toggle("active", x.dataset.to === en.target.id));
      }
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  document.querySelectorAll(".sec").forEach(s => io.observe(s));

  document.addEventListener("click", async e => {
    const chip = e.target.closest("[data-copy]");
    if (!chip) return;
    try {
      await navigator.clipboard.writeText(chip.dataset.copy);
      const span = chip.querySelector("span");
      const old = span.textContent;
      chip.classList.add("copied");
      span.textContent = p(UI.copied);
      setTimeout(() => { chip.classList.remove("copied"); span.textContent = old; }, 1400);
    } catch (err) {}
  });

  /* ---------- 主题 / 打印 ---------- */
  const themeBtn = $("#themeBtn");
  themeBtn.title = p(UI.themeTip);
  themeBtn.setAttribute("aria-label", p(UI.themeTip));
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  const printBtn = $("#printBtn");
  printBtn.title = p(UI.printTip);
  printBtn.setAttribute("aria-label", p(UI.printTip));
  printBtn.addEventListener("click", () => window.print());

  document.documentElement.dataset.theme = localStorage.getItem("theme")
    || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
})();
