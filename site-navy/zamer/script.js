/* ОЛ'РАЙТ — демо «Замер».
   Контакты и ссылки меняются здесь. Пустая строка = демо-ссылка (показывает подсказку и никуда не ведёт). */
const CONFIG = {
  phone: "+7 (000) 000-00-00",
  phoneHref: "",              // например "tel:+79001234567"
  telegram: "",               // например "https://t.me/olright"
  instagram: "",              // например "https://instagram.com/olright"
  startPin: "05",             // какая метка открыта при загрузке
};

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const desktop = matchMedia("(min-width: 960px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  /* ── Тост ── */
  const toast = $("[data-toast]");
  let toastT;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("is-on"), 3200);
  };

  /* ── Конфиг: тексты и ссылки ── */
  $$("[data-cfg-text]").forEach((el) => { el.textContent = CONFIG[el.dataset.cfgText]; });
  $$("[data-cfg]").forEach((a) => {
    const key = a.dataset.cfg;
    const href = key === "phone" ? CONFIG.phoneHref : CONFIG[key];
    if (href) {
      a.href = href;
      if (key !== "phone") { a.target = "_blank"; a.rel = "noopener"; }
    } else {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        say(key === "phone" ? "Демо: рабочий номер появится перед запуском" : `Демо: ссылка на ${key === "telegram" ? "Telegram" : "Instagram"} появится перед запуском`);
      });
    }
  });
  $$("[data-demo]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); say("Демо: документ подготовим перед запуском"); }));

  /* ── Шапка и меню ── */
  const hdr = $("[data-hdr]");
  const burger = $("[data-burger]");
  const menu = $("[data-menu]");
  const onScroll = () => hdr.classList.toggle("is-solid", scrollY > 10 || !menu.hidden);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const setMenu = (open, focusBack) => {
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    onScroll();
    if (open) menu.querySelector("a").focus();
    else if (focusBack) burger.focus();
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a[href^='#']") && !e.target.closest("[data-cfg]")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false, true); });
  document.addEventListener("click", (e) => { if (!menu.hidden && !hdr.contains(e.target)) setMenu(false); });

  /* ── Тур по квартире ── */
  const stage = $("[data-stage]");
  const notesBox = $("[data-notes]");
  const pins = $$("[data-plan] .pin");
  const dots = $$("[data-dots] button");
  const notes = $$(".note");
  const rooms = $$(".plan__rooms rect");
  const leader = $("[data-leader]");
  const line = leader.querySelector("polyline");
  const dot = leader.querySelector("circle");
  const ids = pins.map((p) => p.dataset.pin);
  const seen = new Set();
  let active = null;

  const drawLeader = (animate) => {
    if (!desktop.matches) { notesBox.style.transform = ""; return; }
    if (!active) return;
    const pin = pins.find((p) => p.dataset.pin === active);
    const note = notes.find((n) => n.dataset.note === active);
    const s = stage.getBoundingClientRect();
    const p = pin.getBoundingClientRect();
    const x1 = p.left + p.width / 2 - s.left;
    const y1 = p.top + p.height / 2 - s.top;
    // карточка встаёт вровень с меткой (в пределах сцены)
    notesBox.style.transform = "";
    const n0 = notesBox.getBoundingClientRect();
    const baseTop = n0.top - s.top;
    const h = note.offsetHeight;
    const shift = Math.min(Math.max(y1 - 40 - baseTop, -baseTop), s.height - h - baseTop);
    notesBox.style.transform = `translateY(${shift}px)`;
    const top = baseTop + shift;
    const x3 = n0.left - s.left;
    const y3 = Math.min(Math.max(y1, top + 24), top + h - 24);
    // выносная линия по-чертёжному: горизонталь, излом в зазоре, горизонталь к карточке
    const xg = x3 - 28;
    const pts = `${x1},${y1} ${xg},${y1} ${xg},${y3} ${x3},${y3}`;
    line.setAttribute("points", pts);
    dot.setAttribute("cx", x3); dot.setAttribute("cy", y3);
    const len = (xg - x1) + Math.abs(y3 - y1) + (x3 - xg);
    line.style.strokeDasharray = len;
    line.style.setProperty("--len", len);
    if (animate && !reduced.matches) {
      leader.classList.remove("is-draw");
      void leader.getBoundingClientRect();
      leader.classList.add("is-draw");
    }
  };

  const select = (id, { scrollTrack = true, animate = true, instant = false } = {}) => {
    if (!ids.includes(id)) return;
    if (active) seen.add(active);
    active = id;
    pins.forEach((p) => {
      const on = p.dataset.pin === id;
      p.classList.toggle("is-active", on);
      p.classList.toggle("is-seen", !on && seen.has(p.dataset.pin));
      p.setAttribute("aria-pressed", String(on));
    });
    dots.forEach((d) => d.setAttribute("aria-pressed", String(d.dataset.pin === id)));
    notes.forEach((n) => n.classList.toggle("is-active", n.dataset.note === id));
    rooms.forEach((r) => r.classList.toggle("is-on", r.dataset.room === id));
    if (!desktop.matches && scrollTrack) {
      const note = notes.find((n) => n.dataset.note === id);
      const pad = parseFloat(getComputedStyle(notesBox).paddingLeft) || 0;
      notesBox.scrollTo({ left: note.offsetLeft - notesBox.offsetLeft - pad, behavior: reduced.matches || instant ? "auto" : "smooth" });
    }
    requestAnimationFrame(() => drawLeader(animate));
  };

  pins.forEach((p) => {
    p.addEventListener("click", () => select(p.dataset.pin));
    p.addEventListener("mouseenter", () => rooms.forEach((r) => r.classList.toggle("is-hover", r.dataset.room === p.dataset.pin)));
    p.addEventListener("mouseleave", () => rooms.forEach((r) => r.classList.remove("is-hover")));
    p.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      const next = ids[(ids.indexOf(p.dataset.pin) + k + ids.length) % ids.length];
      select(next);
      pins.find((x) => x.dataset.pin === next).focus();
    });
  });
  dots.forEach((d) => d.addEventListener("click", () => select(d.dataset.pin)));

  // Мобильная лента: активная карточка — та, что ближе к левому краю
  let trackT;
  notesBox.addEventListener("scroll", () => {
    if (desktop.matches) return;
    clearTimeout(trackT);
    trackT = setTimeout(() => {
      const left = notesBox.getBoundingClientRect().left;
      let best = null, dist = Infinity;
      notes.forEach((n) => {
        const d = Math.abs(n.getBoundingClientRect().left - left - (parseFloat(getComputedStyle(notesBox).paddingLeft) || 0));
        if (d < dist) { dist = d; best = n.dataset.note; }
      });
      if (best && best !== active) select(best, { scrollTrack: false });
    }, 90);
  }, { passive: true });

  // Метки первого экрана ведут к туру и открывают нужную точку
  $$(".plan--hero .pin").forEach((a) => a.addEventListener("click", () => select(a.dataset.goto, { animate: true })));

  let rT;
  const redraw = () => { clearTimeout(rT); rT = setTimeout(() => drawLeader(false), 60); };
  addEventListener("resize", redraw);
  desktop.addEventListener?.("change", () => select(active, { animate: false }));
  if (document.fonts) document.fonts.ready.then(redraw);
  addEventListener("load", redraw);

  select(CONFIG.startPin, { animate: false, instant: true });
  seen.clear();
  pins.forEach((p) => p.classList.remove("is-seen"));

  // Линию прорисовываем, когда тур впервые появляется на экране
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { drawLeader(true); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(stage);
  }

  /* ── Форма (демо: ничего не отправляет и не сохраняет) ── */
  const form = $("[data-form]");
  const phone = $("#f-phone");
  const ok = $("#f-ok");
  const status = $("[data-status]");
  const fileName = $("[data-file-name]");
  $("#f-file").addEventListener("change", (e) => {
    const f = e.target.files[0];
    fileName.textContent = f ? f.name : "Прикрепить файл";
  });

  const digits = (v) => v.replace(/\D/g, "");
  phone.addEventListener("input", () => {
    let d = digits(phone.value);
    if (!d) { phone.value = ""; return; }
    if (d[0] === "8") d = "7" + d.slice(1);
    if (d[0] !== "7") d = "7" + d;
    d = d.slice(0, 11);
    const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
    let out = "+7";
    if (p[0]) out += ` (${p[0]}`;
    if (p[0].length === 3) out += ")";
    if (p[1]) out += ` ${p[1]}`;
    if (p[2]) out += `-${p[2]}`;
    if (p[3]) out += `-${p[3]}`;
    phone.value = out;
    if (phone.getAttribute("aria-invalid") === "true") check();
  });

  const setErr = (input, msg) => {
    const box = $("#" + input.getAttribute("aria-describedby"));
    box.textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };
  const check = () => {
    const d = digits(phone.value);
    const a = setErr(phone, !d ? "Укажите телефон — по нему мы перезвоним" : d.length !== 11 ? "Похоже, в номере не хватает цифр" : "");
    const b = setErr(ok, ok.checked ? "" : "Нужно согласие, чтобы мы могли связаться с вами");
    return [a, b];
  };
  ok.addEventListener("change", () => { if (ok.getAttribute("aria-invalid") === "true") check(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.classList.remove("is-ok");
    const [a, b] = check();
    if (!a) { phone.focus(); status.textContent = ""; return; }
    if (!b) { ok.focus(); status.textContent = ""; return; }
    status.textContent = "Демо-форма: данные проверены. Отправка заработает после подключения рабочего канала — сейчас ничего не передано.";
    status.classList.add("is-ok");
  });
})();
