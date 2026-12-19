/* =====================================================================
   SILVA SERV AR CONDICIONADOS — Interactive Application Logic
   Clean ES module, zero external runtime dependencies
   ===================================================================== */

const PHONES = {
  "15": {
    number: "5515997943051",
    display: "(15) 99794-3051",
    label: "Araçoiaba da Serra, Sorocaba e região (DDD 15)",
  },
  "11": {
    number: "5511977951471",
    display: "(11) 97795-1471",
    label: "Região de São Paulo e entorno (DDD 11)",
  },
};

const BA_DATA = {
  turbina: {
    before: "assets/img/ba-turbina-before.webp",
    after: "assets/img/ba-turbina-after.webp",
    altBefore: "Turbina e rotor de ar-condicionado antes da higienização, cobertos por poeira e mofo",
    altAfter: "Turbina e serpentina de ar-condicionado completamente limpas após higienização técnica",
    caption:
      "<strong>Turbina / Rotor e serpentina:</strong> remoção de crostas de poeira e fungos que travam o fluxo de ar, geram mau cheiro e elevam o consumo de energia.",
  },
  evaporadora: {
    before: "assets/img/ba-evap-before.webp",
    after: "assets/img/ba-evap-after.webp",
    altBefore: "Unidade evaporadora e rotor muito sujos antes da limpeza técnica",
    altAfter: "Unidade evaporadora e rotor limpos e higienizados após manutenção",
    caption:
      "<strong>Serpentina e conjunto interno:</strong> limpeza profunda devolvendo a troca térmica original, eliminando bactérias e evitando gotejamento.",
  },
  filtro: {
    before: "assets/img/ba-filtro-before.webp",
    after: "assets/img/ba-filtro-after.webp",
    altBefore: "Filtro de ar-condicionado totalmente obstruído por sujeira escura",
    altAfter: "Filtro de ar-condicionado completamente lavado e desobstruído",
    caption:
      "<strong>Filtros de ar:</strong> quando obstruídos, sufocam o aparelho e devolvem poeira e ácaros direto para o ambiente onde sua família respira.",
  },
};

const GALLERY_ITEMS = [
  {
    src: "assets/img/comercial-midea.webp",
    cat: "comercial",
    tag: "Comercial · Midea Inverter",
    title: "Quatro condensadoras Midea alinhadas em telhado metálico",
    detail: "Fixação nivelada, organização de linhas e acabamento externo em projeto comercial.",
  },
  {
    src: "assets/img/teste-temperatura.webp",
    cat: "instalacao",
    tag: "Instalação · Teste Térmico",
    title: "Validação de rendimento com termômetro digital (10,8 °C)",
    detail: "Entrega técnica conferindo a temperatura de insuflamento e o funcionamento correto do aparelho.",
  },
  {
    src: "assets/img/higienizacao-bolsa.webp",
    cat: "higienizacao",
    tag: "Higienização · Sem Sujeira",
    title: "Lavagem profunda com bolsa coletora azul de proteção",
    detail: "A água suja e os resíduos são canalizados diretamente, preservando paredes, pisos e móveis.",
  },
  {
    src: "assets/img/reparo-placa-lg.webp",
    cat: "reparos",
    tag: "Reparos · LG Dual Inverter",
    title: "Diagnóstico e reparo de placa eletrônica em condensadora",
    detail: "Manutenção corretiva técnica com abertura cuidadosa e checagem de componentes eletrônicos.",
  },
  {
    src: "assets/img/infra-embutida.webp",
    cat: "infra",
    tag: "Infraestrutura · Obra",
    title: "Tubulação de cobre isolada e embutida antes do acabamento",
    detail: "Pré-instalação planejada durante a obra para deixar o ambiente limpo e sem tubulação aparente.",
  },
  {
    src: "assets/img/instalacao-cassete.webp",
    cat: "comercial",
    tag: "Comercial · Cassete",
    title: "Split Cassete de teto integrado à área de lazer",
    detail: "Distribuição uniforme do ar em ambientes amplos com integração discreta ao forro.",
  },
  {
    src: "assets/img/comercial-lg-4.webp",
    cat: "comercial",
    tag: "Comercial · LG Dual Inverter",
    title: "Banco de condensadoras LG em cobertura comercial",
    detail: "Montagem e manutenção de múltiplas unidades para atendimento de alto fluxo.",
  },
  {
    src: "assets/img/acabamento-flangeador.webp",
    cat: "instalacao",
    tag: "Acabamento · Cobre",
    title: "Flangeamento de precisão em tubulação de cobre",
    detail: "Uso de flangeador profissional para conexões estanques e livres de vazamento de gás.",
  },
  {
    src: "assets/img/instalacao-varanda.webp",
    cat: "instalacao",
    tag: "Residencial · Apartamento",
    title: "Instalação em varanda gourmet envidraçada",
    detail: "Cuidado com piso, mobília e alinhamento estético no ambiente do cliente.",
  },
  {
    src: "assets/img/diagnostico-manifold.webp",
    cat: "reparos",
    tag: "Diagnóstico · Manifold",
    title: "Aferição de pressão com conjunto manifold profissional",
    detail: "Conferência técnica do fluido refrigerante e avaliação real antes de qualquer recarga.",
  },
  {
    src: "assets/img/higienizacao-serpentina.webp",
    cat: "higienizacao",
    tag: "Higienização · Evaporadora",
    title: "Acesso completo à serpentina para lavagem técnica",
    detail: "Higienização cuidadosa para eliminar fungos, odores e perda de rendimento.",
  },
  {
    src: "assets/img/acabamento-coletor-po.webp",
    cat: "instalacao",
    tag: "Acabamento · Limpeza",
    title: "Perfuração com coletor de pó direto na parede",
    detail: "Instalação pensada para manter a casa organizada do início ao fim do serviço.",
  },
  {
    src: "assets/img/instalacao-lg-fachada.webp",
    cat: "instalacao",
    tag: "Instalação · LG Dual Inverter",
    title: "Condensadora LG instalada com acabamento de fachada limpo",
    detail: "Suporte nivelado, vedação de passagem e linhas protegidas com fita térmica.",
  },
  {
    src: "assets/img/manutencao-fujitsu.webp",
    cat: "reparos",
    tag: "Manutenção · Fujitsu",
    title: "Manutenção técnica e testes em unidades Fujitsu",
    detail: "Atendimento multimarcas com ferramentas adequadas e diagnóstico transparente.",
  },
  {
    src: "assets/img/instalacao-electrolux.webp",
    cat: "instalacao",
    tag: "Instalação · Electrolux",
    title: "Split Electrolux Color Adapt instalado e testado",
    detail: "Fixação precisa, alinhamento impecável e silêncio em funcionamento.",
  },
  {
    src: "assets/img/acabamento-cobre.webp",
    cat: "infra",
    tag: "Acabamento · Conexão",
    title: "Conexão em latão e tubo de cobre feita no padrão",
    detail: "Cuidado nos detalhes invisíveis que garantem durabilidade e evitam retorno de chamada.",
  },
];

const MARKET_BTUS = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];
const STORAGE_KEY = "silvaserv.quoteDraft.v1";

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const formatNum = (n) => new Intl.NumberFormat("pt-BR").format(n);

function buildWaUrl(ddd, text) {
  const phone = PHONES[ddd]?.number || PHONES["15"].number;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/* Native View Transitions helper with graceful fallback */
function runVT(updateFn) {
  if (!prefersReduced && typeof document.startViewTransition === "function") {
    document.startViewTransition(() => updateFn());
  } else {
    updateFn();
  }
}

/* Safely open/close native <dialog> with click-outside fallback */
function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closeDialog(dialog) {
  if (!dialog || !dialog.open) return;
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

/* ---------- 1. Header Scroll & Active Section ---------- */
function initHeader() {
  const header = $("#site-header");
  const toggle = $("#menu-toggle");
  const drawer = $("#nav-drawer");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeDrawer = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  };

  toggle?.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeDrawer();
    } else {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fechar menu");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("drawer-open");
    }
  });

  $$("a, button", drawer).forEach((el) => {
    el.addEventListener("click", () => closeDrawer());
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
      toggle.focus();
    }
  });

  /* Highlight active nav link — single source of truth */
  const navLinks = $$(".nav-desktop .nav-link");
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const updateActiveNav = () => {
    if (window.scrollY < 160) {
      navLinks.forEach((a) => a.classList.remove("is-active"));
      return;
    }
    const probe = window.scrollY + Math.min(260, window.innerHeight * 0.3);
    let current = "";
    for (const sec of sections) {
      if (sec.offsetTop <= probe) current = `#${sec.id}`;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === current);
    });
  };
  updateActiveNav();
  window.addEventListener("scroll", updateActiveNav, { passive: true });
}

/* ---------- 2. Scroll Reveal ---------- */
function initReveal() {
  const els = $$("[data-reveal]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => obs.observe(el));
}

/* ---------- 3. Before / After Slider ---------- */
function initBeforeAfter() {
  const stage = $("#ba-stage");
  if (!stage) return;
  const imgBefore = $("#ba-img-before");
  const imgAfter = $("#ba-img-after");
  const caption = $("#ba-caption");
  const tabs = $$(".ba-tab");

  let pos = 50;
  let dragging = false;

  const setPos = (next) => {
    pos = Math.max(2, Math.min(98, next));
    const rounded = Math.round(pos);
    stage.style.setProperty("--pos", `${pos}%`);
    stage.setAttribute("aria-valuenow", String(rounded));
    stage.setAttribute("aria-valuetext", `${rounded}% Antes, ${100 - rounded}% Depois`);
  };

  const updateFromClientX = (clientX) => {
    const rect = stage.getBoundingClientRect();
    setPos(((clientX - rect.left) / rect.width) * 100);
  };

  const dismissHint = () => {
    stage.classList.add("has-interacted");
  };

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    dismissHint();
    stage.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });
  const endDrag = () => {
    dragging = false;
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      dismissHint();
      setPos(pos - 6);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      dismissHint();
      setPos(pos + 6);
    } else if (e.key === "Home") {
      e.preventDefault();
      dismissHint();
      setPos(5);
    } else if (e.key === "End") {
      e.preventDefault();
      dismissHint();
      setPos(95);
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.ba;
      const item = BA_DATA[key];
      if (!item) return;
      runVT(() => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        imgBefore.src = item.before;
        imgBefore.alt = item.altBefore;
        imgAfter.src = item.after;
        imgAfter.alt = item.altAfter;
        caption.innerHTML = item.caption;
        setPos(50);
      });
    });
  });

  setPos(50);
}

/* ---------- 4. Real Filter Washing Video Reel ---------- */
function initVideoReel() {
  const video = $("#reel-video");
  const btn = $("#reel-toggle");
  if (!video || !btn) return;

  video.addEventListener("error", () => {
    const media = video.closest(".reel-media");
    if (media && !media.classList.contains("is-fallback")) {
      media.classList.add("is-fallback");
      const msg = document.createElement("p");
      msg.textContent = "Não foi possível carregar o vídeo agora. Veja o antes e depois ao lado.";
      media.appendChild(msg);
    }
  });

  const setIcon = (playing) => {
    btn.setAttribute("aria-label", playing ? "Pausar vídeo" : "Reproduzir vídeo");
    btn.innerHTML = playing
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4a1 1 0 0 0 1.52.85l11.6-7.2a1 1 0 0 0 0-1.7L8.52 3.95A1 1 0 0 0 7 4.8Z"/></svg>`;
  };

  btn.addEventListener("click", () => {
    if (video.paused) {
      video.play().catch(() => {});
      setIcon(true);
    } else {
      video.pause();
      setIcon(false);
    }
  });

  if (!prefersReduced && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().then(() => setIcon(true)).catch(() => setIcon(false));
          } else {
            video.pause();
            setIcon(false);
          }
        });
      },
      { threshold: 0.35 }
    );
    obs.observe(video);
  } else {
    setIcon(false);
  }
}

/* ---------- 5. Smart BTU Calculator ---------- */
let calcState = {
  area: 18,
  sun: "manha",
  people: 2,
  electronics: 1,
  room: "residencial",
  ceiling: "padrao",
  recommended: 12000,
};

function computeBtu() {
  const perM2 = calcState.sun === "tarde" ? 800 : 600;
  let load = calcState.area * perM2;
  load += Math.max(0, calcState.people - 1) * perM2;
  load += calcState.electronics * perM2;
  if (calcState.room === "comercial") load *= 1.1;
  if (calcState.room === "cozinha") load += 2500;
  if (calcState.ceiling === "alto") load *= 1.18;

  const roundedLoad = Math.round(load / 100) * 100;
  const recommended =
    MARKET_BTUS.find((size) => size >= load) ||
    Math.ceil(load / 12000) * 12000;

  calcState.recommended = recommended;

  $("#calc-area-val").textContent = `${calcState.area} m²`;
  const range = $("#calc-area");
  const pct = ((calcState.area - Number(range.min)) / (Number(range.max) - Number(range.min))) * 100;
  range.style.setProperty("--pct", `${pct}%`);

  $("#calc-people-val").textContent = String(calcState.people);
  $("#calc-elec-val").textContent = String(calcState.electronics);
  $("#calc-btu-num").textContent = formatNum(recommended);
  $("#calc-load-text").textContent = `Carga térmica estimada: ${formatNum(roundedLoad)} BTU/h (${calcState.area} m², ${calcState.sun === "tarde" ? "sol da tarde" : "sol da manhã / sombra"}).`;

  const tipEl = $("#calc-tip-text");
  if (recommended > 30000) {
    tipEl.textContent =
      "Para esse porte, vale avaliar Split Cassete, Piso-Teto ou duas unidades Inverter para distribuição uniforme.";
  } else if (calcState.sun === "tarde") {
    tipEl.textContent =
      "Sol forte à tarde pede folga térmica. Modelos Inverter mantêm a temperatura estável com menor consumo elétrico.";
  } else if (calcState.room === "cozinha") {
    tipEl.textContent =
      "Em áreas gourmet ou cozinhas, já somamos carga extra de calor. A consultoria define o melhor ponto longe do fogão.";
  } else {
    tipEl.textContent =
      "Dica Silva Serv: prefira modelos Inverter e confira a infraestrutura elétrica antes da instalação para máxima economia.";
  }
}

function initCalculator() {
  const range = $("#calc-area");
  if (!range) return;

  range.addEventListener("input", () => {
    calcState.area = Number(range.value);
    computeBtu();
  });

  $$("[data-calc-sun]").forEach((btn) => {
    btn.addEventListener("click", () => {
      calcState.sun = btn.dataset.calcSun;
      $$("[data-calc-sun]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      computeBtu();
    });
  });

  $$("[data-calc-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      calcState.room = btn.dataset.calcRoom;
      $$("[data-calc-room]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      computeBtu();
    });
  });

  $$("[data-calc-ceiling]").forEach((btn) => {
    btn.addEventListener("click", () => {
      calcState.ceiling = btn.dataset.calcCeiling;
      $$("[data-calc-ceiling]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      computeBtu();
    });
  });

  $$("[data-stepper]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.stepper;
      const delta = Number(btn.dataset.delta);
      if (target === "people") {
        calcState.people = Math.max(1, Math.min(20, calcState.people + delta));
      } else if (target === "elec") {
        calcState.electronics = Math.max(0, Math.min(12, calcState.electronics + delta));
      }
      computeBtu();
    });
  });

  $("#calc-send-btn")?.addEventListener("click", () => {
    const roomLabels = {
      residencial: "Quarto / Sala",
      comercial: "Escritório / Loja",
      cozinha: "Cozinha / Gourmet",
    };
    const note = `Cálculo de BTUs: ${calcState.area} m², ${calcState.sun === "tarde" ? "sol da tarde" : "pouco sol / manhã"}, ${calcState.people} pessoa(s), ${calcState.electronics} eletrônico(s), ambiente ${roomLabels[calcState.room]}.`;
    openWizard({
      service: "Instalação com garantia",
      btu: `${formatNum(calcState.recommended)} BTUs`,
      notes: note,
    });
  });

  computeBtu();
}

/* ---------- 6. Portfolio Gallery & Lightbox ---------- */
function initGallery() {
  const grid = $("#gallery-grid");
  if (!grid) return;

  grid.innerHTML = GALLERY_ITEMS.map(
    (item, idx) => `
    <button type="button" class="gallery-item" data-cat="${item.cat}" data-idx="${idx}" aria-label="Ampliar foto: ${item.title}">
      <img src="${item.src}" alt="${item.title}" loading="lazy" decoding="async" />
      <span class="gallery-zoom" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>
      </span>
      <span class="gallery-overlay">
        <span class="gallery-cat">${item.tag}</span>
        <span class="gallery-title">${item.title}</span>
      </span>
    </button>`
  ).join("");

  const filters = $$(".filter-btn");
  const cards = $$(".gallery-item", grid);
  const moreWrap = $("#gallery-more-wrap");
  const moreBtn = $("#gallery-more-btn");
  const mobileMQ = window.matchMedia("(max-width: 47.99em)");
  const MOBILE_INITIAL_COUNT = 6;
  let mobileExpanded = false;
  let currentCat = "todas";
  let visibleIndexes = GALLERY_ITEMS.map((_, i) => i);

  const applyGalleryState = () => {
    const isFiltered = currentCat !== "todas";
    grid.classList.toggle("is-filtered", isFiltered);
    visibleIndexes = [];
    let shownCount = 0;

    cards.forEach((card) => {
      const matches = !isFiltered || card.dataset.cat === currentCat;
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        visibleIndexes.push(Number(card.dataset.idx));
        const collapse = mobileMQ.matches && !isFiltered && !mobileExpanded && shownCount >= MOBILE_INITIAL_COUNT;
        card.classList.toggle("is-mobile-collapsed", collapse);
        shownCount += 1;
      } else {
        card.classList.remove("is-mobile-collapsed");
      }
    });

    if (moreWrap && moreBtn) {
      const showMoreBtn = mobileMQ.matches && !isFiltered && !mobileExpanded && visibleIndexes.length > MOBILE_INITIAL_COUNT;
      moreWrap.classList.toggle("is-visible", showMoreBtn);
      moreBtn.setAttribute("aria-expanded", String(mobileExpanded));
    }
  };

  moreBtn?.addEventListener("click", () => {
    runVT(() => {
      mobileExpanded = true;
      applyGalleryState();
    });
  });

  mobileMQ.addEventListener?.("change", () => applyGalleryState());

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCat = btn.dataset.filter;
      runVT(() => {
        filters.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        applyGalleryState();
      });
    });
  });

  applyGalleryState();

  // Lightbox (Native <dialog> with keyboard + touch swipe)
  const lb = $("#lightbox");
  const lbImg = $("#lb-img");
  const lbTitle = $("#lb-title");
  const lbDetail = $("#lb-detail");
  const lbCta = $("#lb-cta");
  let currentPos = 0;
  let lastTrigger = null;

  const renderLb = () => {
    const idx = visibleIndexes[currentPos] ?? 0;
    const item = GALLERY_ITEMS[idx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDetail.textContent = `${item.tag} — ${item.detail} (${currentPos + 1}/${visibleIndexes.length})`;
  };

  const openLb = (globalIdx, triggerEl = null) => {
    lastTrigger = triggerEl;
    currentPos = Math.max(0, visibleIndexes.indexOf(globalIdx));
    renderLb();
    openDialog(lb);
    $("#lb-close").focus();
  };

  const closeLb = () => {
    closeDialog(lb);
    lastTrigger?.focus?.();
  };

  const stepLb = (delta) => {
    currentPos = (currentPos + delta + visibleIndexes.length) % visibleIndexes.length;
    renderLb();
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => openLb(Number(card.dataset.idx), card));
  });

  // Also allow hero strip cards to open lightbox if matched
  $$(".strip-card").forEach((card) => {
    card.addEventListener("click", () => {
      const target = Number(card.dataset.galleryIdx);
      if (!Number.isNaN(target)) {
        visibleIndexes = GALLERY_ITEMS.map((_, i) => i);
        openLb(target, card);
      }
    });
  });

  $("#lb-close").addEventListener("click", closeLb);
  $("#lb-prev").addEventListener("click", () => stepLb(-1));
  $("#lb-next").addEventListener("click", () => stepLb(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  lbCta.addEventListener("click", () => {
    const item = GALLERY_ITEMS[visibleIndexes[currentPos] ?? 0];
    closeLb();
    const mapService = {
      instalacao: "Instalação com garantia",
      higienizacao: "Higienização completa",
      reparos: "Reparos e diagnóstico",
      infra: "Infraestrutura / obra",
      comercial: "Comercial / múltiplas unidades",
    };
    openWizard({
      service: mapService[item.cat] || "Instalação com garantia",
      notes: `Vi no portfólio: "${item.title}". Quero um orçamento parecido.`,
    });
  });

  // Keyboard arrows inside open <dialog>
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });

  // Touch swipe left/right inside Lightbox
  let touchStartX = null;
  lb.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX ?? null;
    },
    { passive: true }
  );
  lb.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 48) stepLb(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );
}

/* ---------- 7. Native FAQ (<details name="faq">) ---------- */
function initFaq() {
  // Handled natively by <details name="faq"> + CSS ::details-content.
  // Keep graceful mutually-exclusive fallback for browsers lacking `name` support.
  const supportsName = "name" in HTMLDetailsElement.prototype;
  if (supportsName) return;
  const items = $$("details.faq-item");
  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
}

/* ---------- 8. Floating WhatsApp Popover (Native Popover API) ---------- */
function initFab() {
  const btn = $("#fab-btn");
  const menu = $("#fab-menu");
  if (!btn || !menu) return;

  const hasPopover = typeof menu.showPopover === "function";

  $("#fab-open-wizard")?.addEventListener("click", () => {
    if (hasPopover) {
      try {
        menu.hidePopover();
      } catch {
        // already hidden
      }
    } else {
      menu.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
    openWizard();
  });

  if (hasPopover) return;

  // Fallback for browsers without Popover API
  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!menu.classList.contains("is-open"));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#fab-wrap")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
  });
}

/* ---------- 8b. Native Web Share ("Indicar / compartilhar site") ---------- */
function initShare() {
  const btn = $("#share-site-btn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const shareData = {
      title: "Silva Serv Ar Condicionados",
      text: "Instalação com garantia, higienização sem sujeira, reparos e infraestrutura — Araçoiaba da Serra, Sorocaba e região (DDD 15 e 11).",
      url: "https://isaacbraym.github.io/silvaserv/",
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user canceled or unsupported context
      }
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      const prev = btn.textContent;
      btn.textContent = "Link copiado! ✓";
      setTimeout(() => {
        btn.textContent = prev;
      }, 2200);
    } catch {
      btn.textContent = shareData.url;
    }
  });
}

/* ---------- 9. 6-Stage Interactive Quote Wizard ---------- */
const defaultDraft = {
  service: "",
  units: "1 aparelho",
  type: "Split Hi-Wall",
  btu: "Preciso de ajuda para calcular",
  property: "Casa",
  city: "Araçoiaba da Serra - SP",
  neighborhood: "",
  urgency: "Esta semana",
  period: "Tanto faz",
  ddd: "15",
  name: "",
  notes: "",
};

let draft = { ...defaultDraft };
let currentStep = 1;
let stepDirection = "forward";
const TOTAL_STEPS = 6;

function loadDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      draft = { ...defaultDraft, ...saved };
    }
  } catch {
    draft = { ...defaultDraft };
  }
}

function saveDraft() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // ignore storage errors
  }
}

function syncWizardUI(focusHeading = false) {
  // Update option buttons
  $$("[data-wiz-field]").forEach((btn) => {
    const field = btn.dataset.wizField;
    const val = btn.dataset.wizVal;
    const selected = draft[field] === val;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });

  // Update inputs
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el && el.value !== val) el.value = val || "";
  };
  setVal("wiz-units", draft.units);
  setVal("wiz-btu", draft.btu);
  setVal("wiz-city", draft.city);
  setVal("wiz-neighborhood", draft.neighborhood);
  setVal("wiz-name", draft.name);
  setVal("wiz-notes", draft.notes);

  // Urgent callout
  const urgentBox = $("#wiz-urgent-note");
  if (urgentBox) {
    urgentBox.classList.toggle("is-visible", draft.urgency === "Hoje / Urgente");
  }

  // Step visibility with directional animation
  $$(".wizard-step").forEach((s) => {
    const active = Number(s.dataset.step) === currentStep;
    s.classList.toggle("is-active", active);
    s.classList.toggle("is-back", active && stepDirection === "back");
  });

  // Active service / BTU context chips (Steps 2-6)
  const ctxRow = $("#wiz-context-row");
  const ctxSrv = $("#wiz-context-service");
  const ctxBtu = $("#wiz-context-btu");
  if (ctxRow && ctxSrv && ctxBtu) {
    const showCtx = currentStep >= 2 && Boolean(draft.service);
    ctxRow.hidden = !showCtx;
    if (showCtx) {
      ctxSrv.textContent = draft.service;
      const hasBtu = draft.btu && draft.btu !== "Preciso de ajuda para calcular";
      ctxBtu.hidden = !hasBtu;
      if (hasBtu) ctxBtu.textContent = draft.btu;
    }
  }

  // Clear inline aria-invalid markers on step change
  $("#wiz-city")?.removeAttribute("aria-invalid");
  $("#wiz-name")?.removeAttribute("aria-invalid");
  const sentNote = $("#wiz-sent-note");
  if (sentNote) sentNote.hidden = true;

  if (focusHeading) {
    const heading = $(`.wizard-step[data-step="${currentStep}"] h3`);
    heading?.focus?.({ preventScroll: true });
  }

  $("#wiz-step-label").textContent = `Etapa ${currentStep} de ${TOTAL_STEPS}`;
  $("#wiz-progress-bar").style.width = `${(currentStep / TOTAL_STEPS) * 100}%`;
  $("#wiz-back").style.visibility = currentStep === 1 ? "hidden" : "visible";

  const nextBtn = $("#wiz-next");
  const sendBtn = $("#wiz-send-wa");
  if (currentStep === TOTAL_STEPS) {
    nextBtn.style.display = "none";
    sendBtn.style.display = "inline-flex";
    const summaryText = buildMessage();
    $("#wiz-summary").textContent = summaryText;
    const phoneInfo = PHONES[draft.ddd] || PHONES["15"];
    sendBtn.href = buildWaUrl(draft.ddd, summaryText);
    sendBtn.querySelector("span").textContent = `Enviar para ${phoneInfo.display}`;
  } else {
    nextBtn.style.display = "inline-flex";
    sendBtn.style.display = "none";
    nextBtn.textContent = currentStep === TOTAL_STEPS - 1 ? "Revisar pedido →" : "Continuar →";
  }

  $("#wiz-error").textContent = "";
}

function buildMessage() {
  const lines = [
    "Olá, Silva Serv Ar Condicionados! Gostaria de solicitar um orçamento:",
    "",
    `• Serviço: ${draft.service || "Não informado"}`,
    `• Equipamento: ${draft.units} (${draft.type})`,
    `• Capacidade (BTUs): ${draft.btu}`,
    `• Imóvel: ${draft.property}`,
    `• Cidade/Bairro: ${draft.city}${draft.neighborhood ? ` — ${draft.neighborhood}` : ""}`,
    `• Prazo / Período: ${draft.urgency} (${draft.period})`,
  ];
  if (draft.name.trim()) lines.push(`• Nome: ${draft.name.trim()}`);
  if (draft.notes.trim()) lines.push(`• Detalhes: ${draft.notes.trim()}`);
  lines.push("", "Enviado pelo site Silva Serv.");
  return lines.join("\n");
}

function validateStep() {
  const cityEl = $("#wiz-city");
  const nameEl = $("#wiz-name");
  if (currentStep === 1 && !draft.service) {
    $("#wiz-error").textContent = "Escolha o serviço desejado para continuar.";
    return false;
  }
  if (currentStep === 3 && !draft.city.trim()) {
    $("#wiz-error").textContent = "Informe sua cidade para agilizar o atendimento.";
    cityEl?.setAttribute("aria-invalid", "true");
    cityEl?.focus();
    return false;
  }
  if (currentStep === 5 && !draft.name.trim()) {
    $("#wiz-error").textContent = "Informe seu nome para prepararmos sua mensagem.";
    nameEl?.setAttribute("aria-invalid", "true");
    nameEl?.focus();
    return false;
  }
  return true;
}

window.openWizard = function openWizard(prefill = null) {
  const modal = $("#wizard-modal");
  if (!modal) return;
  stepDirection = "forward";
  if (prefill && typeof prefill === "object") {
    draft = { ...draft, ...prefill };
    saveDraft();
    currentStep = prefill.service ? 2 : 1;
  } else {
    currentStep = 1;
  }
  syncWizardUI();
  openDialog(modal);
  $("#wiz-close").focus();
};

function closeWizard() {
  const modal = $("#wizard-modal");
  closeDialog(modal);
}

function initWizard() {
  loadDraft();
  const modal = $("#wizard-modal");
  if (!modal) return;

  // Bind triggers across the page
  $$("[data-open-wizard]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const preService = el.dataset.service;
      openWizard(preService ? { service: preService } : null);
    });
  });

  // Option selection
  $$("[data-wiz-field]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const field = btn.dataset.wizField;
      draft[field] = btn.dataset.wizVal;
      saveDraft();
      syncWizardUI();
    });
  });

  // Text / select inputs
  const bindings = [
    ["wiz-units", "units"],
    ["wiz-btu", "btu"],
    ["wiz-city", "city"],
    ["wiz-neighborhood", "neighborhood"],
    ["wiz-name", "name"],
    ["wiz-notes", "notes"],
  ];
  bindings.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", () => {
      draft[key] = el.value;
      if (el.value.trim()) el.removeAttribute("aria-invalid");
      saveDraft();
    });
    el.addEventListener("change", () => {
      draft[key] = el.value;
      if (el.value.trim()) el.removeAttribute("aria-invalid");
      saveDraft();
    });
  });

  $("#wiz-next").addEventListener("click", () => {
    if (!validateStep()) return;
    if (currentStep < TOTAL_STEPS) {
      stepDirection = "forward";
      currentStep += 1;
      syncWizardUI(true);
    }
  });

  $("#wiz-back").addEventListener("click", () => {
    if (currentStep > 1) {
      stepDirection = "back";
      currentStep -= 1;
      syncWizardUI(true);
    }
  });

  $("#wiz-send-wa")?.addEventListener("click", () => {
    const sentNote = $("#wiz-sent-note");
    if (sentNote) sentNote.hidden = false;
  });

  $("#wiz-copy").addEventListener("click", async () => {
    const btn = $("#wiz-copy");
    try {
      await navigator.clipboard.writeText(buildMessage());
      btn.textContent = "Resumo copiado!";
      setTimeout(() => {
        btn.textContent = "Copiar resumo";
      }, 2200);
    } catch {
      btn.textContent = "Selecione o texto acima";
    }
  });

  $("#wiz-close").addEventListener("click", closeWizard);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeWizard();
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initReveal();
  initBeforeAfter();
  initVideoReel();
  initCalculator();
  initGallery();
  initFaq();
  initFab();
  initShare();
  initWizard();
  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
