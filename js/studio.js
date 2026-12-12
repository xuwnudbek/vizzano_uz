/* ─────────── PROCESS: scroll bilan kostyum yig'iladi ─────────── */
(() => {
  const sec = document.getElementById("process");
  if (!sec) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const STEPS = 6;

  const pieces = {};
  sec.querySelectorAll("[data-pc]").forEach((el) => (pieces[el.dataset.pc] = el));
  const stitches = sec.querySelectorAll(".st");
  const detail = sec.querySelector(".pd");
  const items = [...sec.querySelectorAll("#procList li")];
  const num = document.getElementById("procNum");
  const nameEl = document.getElementById("procName");
  const textEl = document.getElementById("procText");
  const bar = document.getElementById("procBar");

  let step = -1;
  let ticking = false;

  function paintStep(i) {
    step = i;
    num.textContent = "0" + (i + 1);
    nameEl.textContent = I18N.t(`pr${i + 1}.h`);
    textEl.textContent = I18N.t(`pr${i + 1}.p`);
    items.forEach((li, k) => li.classList.toggle("on", k === i));
  }

  function paint(p) {
    // Bo'laklar birinchi ~55% da yig'iladi, keyin tayyor kostyum turadi.
    const e = reduce ? 0 : Math.pow(1 - clamp(p / 0.55), 3);
    const k = 0.5; // bo'laklar yon ustundagi qadamlar ro'yxatiga tegmasligi uchun
    const tf = {
      ls: `translate(${-130 * e * k}px, ${50 * e * k}px) rotate(${-28 * e}deg)`,
      rs: `translate(${130 * e * k}px, ${50 * e * k}px) rotate(${28 * e}deg)`,
      lb: `translate(${-70 * e * k}px, ${10 * e * k}px) rotate(${-6 * e}deg)`,
      rb: `translate(${70 * e * k}px, ${10 * e * k}px) rotate(${6 * e}deg)`,
      ll: `translate(${-50 * e * k}px, ${-90 * e * k}px) rotate(${-16 * e}deg)`,
      rl: `translate(${50 * e * k}px, ${-90 * e * k}px) rotate(${16 * e}deg)`,
      sh: `translate(0px, ${-60 * e * k}px)`,
    };
    for (const k in tf) if (pieces[k]) pieces[k].style.transform = tf[k];
    stitches.forEach((s) => (s.style.opacity = (0.9 * e).toFixed(3)));
    if (detail) detail.style.opacity = reduce ? 1 : clamp((p - 0.4) / 0.15).toFixed(3);
    bar.style.width = (p * 100).toFixed(1) + "%";

    const i = Math.min(STEPS - 1, Math.floor(p * STEPS));
    if (i !== step) paintStep(i);
  }

  function measure() {
    ticking = false;
    const r = sec.getBoundingClientRect();
    const max = sec.offsetHeight - window.innerHeight;
    paint(max > 0 ? clamp(-r.top / max) : 0);
  }
  function request() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(measure);
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  document.addEventListener("langchange", () => {
    paintStep(Math.max(step, 0));
  });
  measure();
})();

/* ─────────── PRIVATE LABEL KONFIGURATORI ─────────── */
(() => {
  const root = document.getElementById("labVisual");
  if (!root) return;

  const tag = document.getElementById("labTag");
  const colorName = document.getElementById("labColorName");
  const summary = document.getElementById("labSummary");
  const saveEl = document.getElementById("labSave");
  const textIn = document.getElementById("lab-text");
  const qtyIn = document.getElementById("lab-qty");
  const modelBtns = [...document.querySelectorAll("#labModels .opt")];
  const colorBtns = [...document.querySelectorAll("#labColors .sw")];
  const jacket = root.querySelector(".jacket");

  const SAVE_PER_UNIT = 3; // USD — saytdagi "kamida $3" kafolati
  let model = 1;
  let color = 0;

  const fmt = (n) => n.toLocaleString("en-US");
  const qty = () => Math.max(0, Math.floor(Number(qtyIn.value) || 0));
  const brand = () => textIn.value.trim() || I18N.t("lab.brand");
  const fill = (tpl, vars) =>
    tpl.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ""));
  const vars = () => ({
    model: I18N.t(`lab.m${model}`),
    color: I18N.t(`lab.c${color + 1}`),
    qty: fmt(qty()),
    label: brand(),
  });

  function render() {
    modelBtns.forEach((b) => {
      const on = Number(b.dataset.model) === model;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    colorBtns.forEach((b) => {
      const on = Number(b.dataset.color) === color;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
      b.title = b.ariaLabel = I18N.t(`lab.c${Number(b.dataset.color) + 1}`);
    });
    const cb = colorBtns[color];
    jacket.style.setProperty("--fab", cb.dataset.base);
    jacket.style.setProperty("--fab-d", cb.dataset.dark);
    colorName.textContent = I18N.t(`lab.c${color + 1}`);
    tag.textContent = brand().toUpperCase();
    summary.textContent = fill(I18N.t("lab.sum"), vars());
    saveEl.textContent = "$" + fmt(qty() * SAVE_PER_UNIT);
  }

  modelBtns.forEach((b) =>
    b.addEventListener("click", () => {
      model = Number(b.dataset.model);
      render();
    }),
  );
  colorBtns.forEach((b) =>
    b.addEventListener("click", () => {
      color = Number(b.dataset.color);
      render();
    }),
  );
  textIn.addEventListener("input", render);
  qtyIn.addEventListener("input", render);
  document.addEventListener("langchange", render);

  // "Send this request": konfiguratsiyani kontakt formasi xabariga yozadi.
  let lastAuto = "";
  document.getElementById("labCta").addEventListener("click", () => {
    const msg = document.getElementById("f-msg");
    if (!msg) return;
    const auto = fill(I18N.t("lab.msg"), vars());
    if (!msg.value.trim() || msg.value === lastAuto) msg.value = auto;
    else if (!msg.value.includes(auto)) msg.value = auto + "\n\n" + msg.value;
    lastAuto = auto;
  });

  render();
})();
