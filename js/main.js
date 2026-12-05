/* =========================================================
   BY ANÁLIA — configuração e interações
   ---------------------------------------------------------
   >>> EDITE AQUI os dados reais da loja antes de publicar <<<
   ========================================================= */

// Número do WhatsApp: código do país + DDD + número, só dígitos. Ex.: "5511999998888"
const WHATSAPP_NUMBER = "5584999846608";

const CONFIG = {
  // Como o número aparece no rodapé. Ex.: "(11) 99999-8888"
  whatsappDisplay: "(84) 99984-6608",
  // Instagram: usuário sem @. Ex.: "byanaliaa_"
  instagramUser: "byanaliaa_",
  // Horário de atendimento exibido no rodapé
  hours: "Seg. a sex. · horário a definir",
  // Endereço (deixe "" para esconder a linha do rodapé)
  address: "",
  // Link da política de privacidade (deixe "#" até ter a página)
  privacyUrl: "#",

  messages: {
    general: "Olá! Vim pelo site da By Anália e gostaria de conhecer as peças disponíveis.",
    product: (name) =>
      `Olá! Vi o produto ${name} no site da By Anália e gostaria de saber mais sobre disponibilidade, tamanhos e valores.`,
    category: (name) =>
      `Olá! Vim pelo site da By Anália e gostaria de ver as peças da categoria ${name}.`,
  },
};

/* ---------------------------------------------------------
   PRODUTOS EM DESTAQUE
   - front / back: foto de frente e de costas (caminho local, ex.: "img/produtos/peca-frente.webp")
   - price: texto livre. Ex.: "R$ 189,90". Use "Sob consulta" se preferir não mostrar.
   - sizes: lista de tamanhos, ex.: ["P", "M", "G"]. Deixe [] para não mostrar.
   - badge: etiqueta opcional ("Novo", "Favorito"...) ou "" para nenhuma.
   --------------------------------------------------------- */
const P = "img/produtos/";
const PRODUCTS = [
  { name: "Macacão Cinto",  price: "Sob consulta", sizes: [], badge: "", front: P + "macacao-cinto-frente.webp",  back: P + "macacao-cinto-costas.webp",  alt: "Macacão rosa com decote transpassado e cinto com fivela dourada" },
  { name: "Macacão Lua",    price: "Sob consulta", sizes: [], badge: "", front: P + "macacao-lua-frente.webp",    back: P + "macacao-lua-costas.webp",    alt: "Macacão vermelho de um ombro só com recorte vazado na cintura" },
  { name: "Vestido Aline",  price: "Sob consulta", sizes: [], badge: "", front: P + "vestido-aline-frente.webp",  back: P + "vestido-aline-costas.webp",  alt: "Vestido vermelho curto, gola alta e saia evasê" },
  { name: "Vestido Brisa",  price: "Sob consulta", sizes: [], badge: "", front: P + "vestido-brisa-frente.jpg",   back: P + "vestido-brisa-costas.jpg",   alt: "Vestido off-white de um ombro só com saia balonê" },
  { name: "Vestido Elis",   price: "Sob consulta", sizes: [], badge: "", front: P + "vestido-elis-frente.webp",   back: P + "vestido-elis-costas.jpg",    alt: "Vestido branco ombro a ombro com babado" },
  { name: "Short Saia",     price: "Sob consulta", sizes: [], badge: "", front: P + "short-saia-frente.jpg",      back: P + "short-saia-costas.jpg",      alt: "Short saia off-white com cintura alta, usado com blusa frente única vermelha" },
];

/* =========================================================
   Não é necessário editar abaixo desta linha
   ========================================================= */

const isPlaceholderNumber = !/^\d{12,13}$/.test(WHATSAPP_NUMBER);
if (isPlaceholderNumber) {
  console.warn("[By Anália] Defina WHATSAPP_NUMBER em js/main.js — os links do WhatsApp usam um número provisório.");
}

/** Monta o link wa.me com a mensagem codificada */
function waLink(message = CONFIG.messages.general) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function imgUrl(src, w, h) {
  if (!/^\d+-[\w]+$/.test(src)) return src; // caminho local ou URL completa
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

document.documentElement.classList.add("js");

/* ---------- Produtos: cada card mostra a frente e, ao trocar, as costas ---------- */
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((p, k) => {
    const name = escapeHtml(p.name);
    const alt = escapeHtml(p.alt || p.name);
    const hasBack = Boolean(p.back);
    return `
      <li class="prod">
        <div class="prod__media">
          <img class="prod__img prod__img--front" loading="lazy" decoding="async" width="600" height="800"
               src="${escapeHtml(p.front)}" alt="${alt}, vista de frente">
          ${hasBack ? `<div class="prod__back"><img class="prod__img prod__img--back" loading="lazy" decoding="async" width="600" height="800"
               src="${escapeHtml(p.back)}" alt="${alt}, vista de costas"></div>` : ""}
          ${p.badge ? `<span class="prod__badge">${escapeHtml(p.badge)}</span>` : ""}
          ${hasBack ? `<div class="prod__views" role="group" aria-label="Ver ${name} de frente ou de costas">
            <button type="button" class="prod__view" data-view="front" aria-pressed="true">Frente</button>
            <button type="button" class="prod__view" data-view="back" aria-pressed="false">Costas</button>
          </div>` : ""}
        </div>
        <div class="prod__body">
          <div class="prod__row">
            <h3 class="prod__name">${name}</h3>
            <p class="prod__price">${escapeHtml(p.price)}</p>
          </div>
          ${p.sizes && p.sizes.length ? `<p class="prod__sizes"><span class="sr-only">Tamanhos: </span>${p.sizes.map(escapeHtml).join("<span aria-hidden=\"true\"> · </span>")}</p>` : ""}
          <a class="prod__btn" href="${waLink(CONFIG.messages.product(p.name))}"
             target="_blank" rel="noopener" aria-label="Quero essa peça: ${name} (abre o WhatsApp)">
            <svg class="icon" aria-hidden="true"><use href="#i-whatsapp"/></svg>Quero essa peça!
          </a>
        </div>
      </li>`;
  }).join("");

  const note = document.createElement("p");
  note.className = "demo-note";
  note.textContent = "Tamanhos, cores e valores sob consulta. Fale com a gente pelo WhatsApp.";
  grid.after(note);

  initProductViews(grid);
}

/* Frente / costas: botões (todo dispositivo), passar o mouse (desktop) e deslizar (celular) */
function initProductViews(grid) {
  const setView = async (card, view) => {
    card.querySelectorAll(".prod__view").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    // só abre a cortina quando a foto de costas já carregou
    const back = card.querySelector(".prod__img--back");
    if (view === "back" && !back.complete) { back.loading = "eager"; try { await back.decode(); } catch (e) {} }
    card.classList.toggle("is-back", card.querySelector("[data-view=back]").getAttribute("aria-pressed") === "true");
  };
  grid.querySelectorAll(".prod").forEach((card) => {
    const media = card.querySelector(".prod__media");
    if (!card.querySelector(".prod__img--back")) return;
    card.querySelectorAll(".prod__view").forEach((b) => b.addEventListener("click", () => setView(card, b.dataset.view)));

    // desktop: ao passar o mouse mostra as costas; ao sair, volta para a vista escolhida
    let chosen = "front";
    card.querySelectorAll(".prod__view").forEach((b) => b.addEventListener("click", () => (chosen = b.dataset.view)));
    media.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") setView(card, "back"); });
    media.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") setView(card, chosen); });

    // celular: deslizar para o lado troca a vista
    let x0 = null, y0 = 0;
    media.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    media.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      chosen = dx < 0 ? "back" : "front";
      setView(card, chosen);
    });
  });
}

/* ---------- Links do WhatsApp / Instagram / dados do rodapé ---------- */
function wireLinks() {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const cat = a.dataset.waCategory;
    a.href = waLink(cat ? CONFIG.messages.category(cat) : CONFIG.messages.general);
    a.target = "_blank";
    a.rel = "noopener";
  });

  const igUrl = `https://www.instagram.com/${CONFIG.instagramUser}/`;
  document.querySelectorAll("[data-instagram]").forEach((a) => (a.href = igUrl));
  document.querySelectorAll("[data-ig-display]").forEach((el) => (el.textContent = "@" + CONFIG.instagramUser));
  document.querySelectorAll("[data-wa-display]").forEach((el) => (el.textContent = CONFIG.whatsappDisplay));
  document.querySelectorAll("[data-hours]").forEach((el) => (el.textContent = CONFIG.hours));
  document.querySelectorAll("[data-privacy]").forEach((a) => (a.href = CONFIG.privacyUrl));

  const addrRow = document.querySelector("[data-address-row]");
  if (addrRow) {
    if (CONFIG.address) addrRow.querySelector("[data-address]").textContent = CONFIG.address;
    else addrRow.remove();
  }
}

/* ---------- Header: sombra ao rolar + menu mobile ---------- */
function initHeader() {
  const header = document.querySelector(".header");
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("menu");
  const mq = window.matchMedia("(min-width: 960px)");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setOpen = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); burger.focus(); }
  });
  mq.addEventListener("change", (e) => { if (e.matches) setOpen(false); });

  // Destaca o item do menu da seção visível
  const links = [...document.querySelectorAll(".nav__link")];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }
}

/* ---------- Botão flutuante: some quando o CTA final está visível ---------- */
function initFloat() {
  const btn = document.querySelector(".wa-float");
  const zones = [document.getElementById("contato"), document.querySelector(".footer")].filter(Boolean);
  if (!btn || !zones.length || !("IntersectionObserver" in window)) return;
  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
    btn.classList.toggle("is-hidden", visible.size > 0);
  }, { threshold: 0.2 });
  zones.forEach((z) => io.observe(z));
}

/* ---------- FAQ (accordion) ---------- */
function initAccordion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-accordion] .faq__q").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (reduce) { panel.hidden = open; return; }

      if (open) {
        panel.style.height = panel.scrollHeight + "px";
        requestAnimationFrame(() => (panel.style.height = "0px"));
        panel.addEventListener("transitionend", () => { panel.hidden = true; panel.style.height = ""; }, { once: true });
      } else {
        panel.hidden = false;
        panel.style.height = "0px";
        requestAnimationFrame(() => (panel.style.height = panel.scrollHeight + "px"));
        panel.addEventListener("transitionend", () => (panel.style.height = ""), { once: true });
      }
    });
  });
}

/* ---------- Carrossel de depoimentos (mobile) ---------- */
function initCarousel() {
  document.querySelectorAll("[data-carousel]").forEach((root) => {
    const track = root.querySelector("[data-carousel-track]");
    const slides = [...track.children];
    const prev = root.querySelector("[data-carousel-prev]");
    const next = root.querySelector("[data-carousel-next]");
    const dotsWrap = root.querySelector("[data-carousel-dots]");

    const dots = slides.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Ir para o depoimento ${i + 1}`);
      b.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(b);
      return b;
    });

    const current = () => {
      const left = track.scrollLeft;
      let best = 0, dist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft) - left);
        if (d < dist) { dist = d; best = i; }
      });
      return best;
    };
    const goTo = (i) => {
      const pad = parseFloat(getComputedStyle(track).paddingLeft);
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft - pad, behavior: "smooth" });
    };
    const update = () => {
      const i = current();
      dots.forEach((d, j) => d.setAttribute("aria-current", String(i === j)));
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    };

    prev.addEventListener("click", () => goTo(Math.max(0, current() - 1)));
    next.addEventListener("click", () => goTo(Math.min(slides.length - 1, current() + 1)));
    let t;
    track.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
}

/* ---------- Movimento: título do hero palavra a palavra + revelações ao rolar ---------- */
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement("span"); w.className = "word";
          const inner = document.createElement("span"); inner.className = "word__in";
          inner.style.setProperty("--i", i++); inner.textContent = part;
          w.appendChild(inner); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  el.setAttribute("aria-label", el.textContent.trim());
  walk(el);
  el.querySelectorAll(".word").forEach((w) => w.setAttribute("aria-hidden", "true"));
}

function initMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const title = document.querySelector(".hero__title");
  if (title && !reduce) splitWords(title);
  if (reduce || !("IntersectionObserver" in window)) return;

  const groups = [
    [".cat-card__media, .prod__media, .cta__media", "img"],
    [".section-head, .fit__intro, .fit__panel, .chat__text, .first__text, .faq__head, .faq, .cta__text", "up"],
  ];
  const targets = [];
  groups.forEach(([sel, kind]) => document.querySelectorAll(sel).forEach((el) => {
    el.dataset.reveal = kind; targets.push(el);
  }));

  // Só esconde o que ainda está abaixo da dobra: nada visível pisca ao carregar
  const fold = window.innerHeight;
  const io = new IntersectionObserver((entries) => {
    const entering = entries.filter((e) => e.isIntersecting).sort((a, b) =>
      a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
    entering.forEach((e, n) => {
      e.target.style.setProperty("--d", Math.min(n, 3) * 0.09 + "s");
      e.target.classList.remove("is-pending");
      io.unobserve(e.target);
      setTimeout(() => e.target.style.removeProperty("--d"), 1800);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < fold * 0.92) return;
    el.classList.add("is-pending");
    io.observe(el);
  });
}

/* ---------- Hero: troca de fotos (carrossel) ---------- */
function initHeroSlides() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".hero__slide")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MS = 6500;
  let i = 0, timer = null, visible = true;

  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    tint(slides[i].dataset.accent);
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => {
    if (reduce || timer || !visible || document.hidden) return;
    timer = setInterval(() => show(i + 1), MS);
  };

  // cor de destaque da frase, tirada de cada foto
  const emWords = [...hero.querySelectorAll(".hero__title em .word")];
  emWords.forEach((w, k) => w.style.setProperty("--j", k));
  const tint = (color) => {
    if (!color) return;
    hero.style.setProperty("--accent", color);
    if (reduce) return;
    emWords.forEach((w) => { w.classList.remove("is-tinting"); void w.offsetWidth; w.classList.add("is-tinting"); });
  };
  emWords.forEach((w) => w.addEventListener("animationend", (e) => { if (e.animationName === "tint-wave") w.classList.remove("is-tinting"); }));

  slides[0].classList.add("is-active");
  hero.style.setProperty("--accent", slides[0].dataset.accent);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : stop(); }).observe(hero);
  }
  play();
}

/* ---------- Provador: sugere o tamanho a partir de busto, cintura e quadril ---------- */
// faixas em cm (mín., máx.) de cada tamanho — mesma tabela mostrada no site
const SIZE_TABLE = [
  { size: "PP", busto: [78, 84],   cintura: [60, 66], quadril: [86, 92] },
  { size: "P",  busto: [85, 88],   cintura: [67, 70], quadril: [93, 96] },
  { size: "M",  busto: [89, 94],   cintura: [71, 76], quadril: [97, 102] },
  { size: "G",  busto: [95, 100],  cintura: [77, 82], quadril: [103, 108] },
  { size: "GG", busto: [101, 108], cintura: [83, 90], quadril: [109, 116] },
];
function initFit() {
  const panel = document.querySelector("[data-fit-panel]");
  if (!panel) return;
  const inputs = [...panel.querySelectorAll("[data-fit]")];
  const sizeEl = panel.querySelector("[data-fit-size]");
  const whyEl = panel.querySelector("[data-fit-why]");
  const cta = panel.querySelector("[data-fit-cta]");
  const ctaLabel = panel.querySelector("[data-fit-cta-label]");
  const rows = [...panel.querySelectorAll("[data-fit-row]")];
  const names = { busto: "busto", cintura: "cintura", quadril: "quadril" };

  // índice do tamanho para uma medida: o primeiro cujo máximo comporta o valor
  const indexFor = (key, v) => {
    const k = SIZE_TABLE.findIndex((s) => v <= s[key][1]);
    return k === -1 ? SIZE_TABLE.length - 1 : k;
  };
  let last = "";
  const update = () => {
    const vals = {};
    inputs.forEach((i) => {
      vals[i.dataset.fit] = Number(i.value);
      const pct = ((i.value - i.min) / (i.max - i.min)) * 100;
      i.style.setProperty("--fill", pct + "%");
      panel.querySelector(`[data-fit-out="${i.dataset.fit}"]`).textContent = i.value + " cm";
    });
    const idx = Object.fromEntries(Object.keys(vals).map((k) => [k, indexFor(k, vals[k])]));
    const top = Math.max(...Object.values(idx));
    const size = SIZE_TABLE[top].size;
    const deciders = Object.keys(idx).filter((k) => idx[k] === top);
    const over = Object.keys(vals).some((k) => vals[k] > SIZE_TABLE[SIZE_TABLE.length - 1][k][1]);

    whyEl.textContent = over
      ? "Uma das medidas passa da nossa tabela. Fale com a gente: ajudamos a escolher a peça certa."
      : deciders.length === 3
        ? `Suas três medidas caem no ${size}.`
        : `Pela maior medida (${deciders.map((k) => names[k]).join(" e ")}). Entre dois tamanhos, prefira o maior em peças sem elasticidade.`;
    if (size !== last) {
      sizeEl.textContent = size;
      sizeEl.classList.remove("is-changing"); void sizeEl.offsetWidth; sizeEl.classList.add("is-changing");
      rows.forEach((r) => r.classList.toggle("is-match", r.dataset.fitRow === size));
      ctaLabel.textContent = `Ver peças no ${size}`;
      last = size;
    }
    cta.href = waLink(`Olá! Usei o provador do site da By Anália: busto ${vals.busto} cm, cintura ${vals.cintura} cm e quadril ${vals.quadril} cm. O tamanho sugerido foi ${size}. Quais peças vocês têm nesse tamanho?`);
  };
  inputs.forEach((i) => i.addEventListener("input", update));
  update();
}

/* ---------- Primeiras clientes: botão do WhatsApp e etiqueta que balança ao aparecer ---------- */
function initFirst() {
  const cta = document.querySelector("[data-first-cta]");
  if (cta) {
    cta.href = waLink("Olá! Quero ser uma das primeiras clientes da By Anália e receber as novidades em primeira mão.");
    cta.target = "_blank"; cta.rel = "noopener";
  }
  const art = document.querySelector(".first__art");
  if (!art) return;
  if (!("IntersectionObserver" in window)) { art.classList.add("is-in"); return; }
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { art.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.4 });
  io.observe(art);
}

/* ---------- Como comprar: a conversa se escreve sozinha quando aparece na tela ---------- */
function initChat() {
  const root = document.querySelector("[data-chat]");
  if (!root) return;
  const msgs = [...root.querySelectorAll(".msg:not(.msg--typing)")];
  const typing = root.querySelector("[data-chat-typing]");
  const status = root.querySelector("[data-chat-status]");
  const steps = [...root.querySelectorAll(".chat__step")];
  const replay = root.querySelector("[data-chat-replay]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lightStep = (n) => steps.forEach((s) => s.classList.toggle("is-on", Number(s.dataset.stepLabel) <= n));

  if (reduce || !("IntersectionObserver" in window)) { lightStep(3); return; }
  root.classList.add("is-ready");

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0;
  const play = async () => {
    const id = ++run;
    replay.hidden = true;
    msgs.forEach((m) => m.classList.remove("is-shown"));
    lightStep(0);
    for (const m of msgs) {
      if (id !== run) return;
      const fromShop = m.classList.contains("msg--shop");
      if (fromShop) {
        // a loja "digita" antes de responder
        status.textContent = "digitando…";
        typing.classList.add("is-shown");
        await wait(m.classList.contains("msg--img") ? 900 : 1300);
        typing.classList.remove("is-shown");
        status.textContent = "online";
      } else {
        await wait(900);
      }
      if (id !== run) return;
      lightStep(Number(m.dataset.step));
      m.classList.add("is-shown");
      await wait(500);
    }
    replay.hidden = false;
  };
  replay.addEventListener("click", play);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.35 });
  io.observe(root.querySelector(".phone"));
}

renderProducts();
wireLinks();
initHeader();
initAccordion();
initCarousel();
initFloat();
initMotion();
initFit();
initFirst();
initChat();
initHeroSlides();
