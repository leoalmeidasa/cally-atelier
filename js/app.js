(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  const waUrl = (msg) => `https://wa.me/${S.phone}?text=${encodeURIComponent(msg)}`;
  const KINDS = {
    product: { label: "Quero este", message: () => S.productMessage },
    portfolio: { label: "Quero um assim", message: () => S.portfolioMessage },
  };
  const itemUrl = (p, kind) => waUrl(KINDS[kind].message().replace("{produto}", p.name));
  const initial = (s) => (s.trim()[0] || "?").toUpperCase();

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else if (v === true) node.setAttribute(k, "");
      else node.setAttribute(k, v);
    }
    for (const c of [].concat(children)) if (c) node.append(c);
    return node;
  }

  const waIcon = () => el("span", { html: '<svg class="icon"><use href="#i-wa"/></svg>' }).firstChild;

  // ---------- Cabeçalho ----------
  $("site-name").textContent = S.name;
  $("footer-name").textContent = S.name;
  $("tagline").textContent = S.tagline;
  if (S.logo) $("logo").src = S.logo;
  $("footer-tagline").textContent = S.tagline;
  $("footer-ig").href = `https://www.instagram.com/${S.instagram}/`;
  $("footer-ig").textContent = `@${S.instagram}`;
  $("footer-wa").href = waUrl(S.defaultMessage);
  $("year").textContent = new Date().getFullYear();
  $("ig-link").href = `https://www.instagram.com/${S.instagram}/`;
  $("ig-handle").textContent = `@${S.instagram}`;
  $("wa-main").href = waUrl(S.defaultMessage);
  $("wa-float").href = waUrl(S.defaultMessage);

  // Esconde o botão flutuante enquanto o botão principal está visível
  new IntersectionObserver(([e]) => {
    $("wa-float").classList.toggle("hidden", e.isIntersecting);
  }).observe($("wa-main"));

  // ---------- Mídia ----------
  function mediaNode(m, { inCard }) {
    if (!m) return null;
    if (m.type === "video") {
      return el("video", {
        src: m.src,
        poster: m.poster,
        muted: true,
        loop: true,
        playsinline: true,
        preload: inCard ? "metadata" : "auto",
        controls: !inCard,
        autoplay: !inCard,
      });
    }
    return el("img", { src: m.src, alt: m.alt || "", loading: inCard ? "lazy" : "eager" });
  }

  // Vídeos dos cards tocam só quando aparecem na tela
  const videoObserver = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      v.muted = true;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.5 });

  // ---------- Catálogo ----------
  const products = S.products || [];
  const portfolio = S.portfolio || [];
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  let activeCategory = null;

  function renderFilters() {
    const nav = $("filters");
    if (categories.length < 2) { nav.hidden = true; return; }
    const chips = [null, ...categories].map((c) =>
      el("button", {
        class: "chip",
        type: "button",
        "aria-pressed": String(c === activeCategory),
        text: c || "Todos",
        onclick: () => { activeCategory = c; renderFilters(); renderGrid(); },
      })
    );
    nav.replaceChildren(...chips);
  }

  function card(p, kind) {
    const media = p.media || [];
    const first = media[0];
    const visual = first ? mediaNode(first, { inCard: true }) : el("div", { class: "placeholder", text: initial(p.name) });
    if (visual.tagName === "VIDEO") videoObserver.observe(visual);

    const hasVideo = media.some((m) => m.type === "video");
    const badge = media.length > 1 || hasVideo
      ? el("span", {
          class: "badge",
          html: (hasVideo ? '<svg class="icon"><use href="#i-play"/></svg>' : "") +
                (media.length > 1 ? `1/${media.length}` : "vídeo"),
        })
      : null;

    return el("article", { class: "card" }, [
      el("button", {
        class: "card-media",
        type: "button",
        "aria-label": `Ver ${p.name}`,
        onclick: () => openLightbox(p, kind),
      }, [visual, badge]),
      el("div", { class: "card-body" }, [
        el("h3", { text: p.name }),
        p.description ? el("p", { text: p.description }) : null,
        p.price ? el("span", { class: "price", text: p.price }) : null,
        el("a", {
          class: "btn btn-primary btn-sm",
          href: itemUrl(p, kind),
          target: "_blank",
          rel: "noopener",
        }, [waIcon(), KINDS[kind].label]),
      ]),
    ]);
  }

  function renderGrid() {
    const items = products
      .filter((p) => !activeCategory || p.category === activeCategory)
      .map((p) => card(p, "product"));
    $("grid").replaceChildren(...items);
  }

  function renderPortfolio() {
    $("portfolio-grid").replaceChildren(...portfolio.map((p) => card(p, "portfolio")));
  }

  // ---------- Lightbox ----------
  const lb = $("lightbox");
  let current = { product: null, index: 0 };

  function showMedia() {
    const media = current.product.media || [];
    const m = media[current.index];
    $("lb-media").replaceChildren(
      m ? mediaNode(m, { inCard: false }) : el("div", { class: "placeholder", text: initial(current.product.name) })
    );
    const multi = media.length > 1;
    $("lb-prev").hidden = !multi;
    $("lb-next").hidden = !multi;
    $("lb-dots").replaceChildren(...(multi ? media.map((_, i) =>
      el("button", {
        type: "button",
        "aria-label": `Mídia ${i + 1}`,
        "aria-current": String(i === current.index),
        onclick: () => { current.index = i; showMedia(); },
      })) : []));
  }

  function step(delta) {
    const n = (current.product.media || []).length;
    if (n < 2) return;
    current.index = (current.index + delta + n) % n;
    showMedia();
  }

  function openLightbox(p, kind) {
    current = { product: p, index: 0 };
    $("lb-title").textContent = p.name;
    $("lb-desc").textContent = p.description || "";
    $("lb-price").textContent = p.price || "";
    $("lb-wa").href = itemUrl(p, kind);
    $("lb-wa-label").textContent = KINDS[kind].label;
    showMedia();
    lb.showModal();
  }

  function closeLightbox() {
    lb.close();
  }

  lb.addEventListener("close", () => $("lb-media").replaceChildren());
  $("lb-close").addEventListener("click", closeLightbox);
  $("lb-prev").addEventListener("click", () => step(-1));
  $("lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Deslizar para trocar de mídia no celular
  let touchX = null;
  $("lb-media").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  $("lb-media").addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  if (S.catalogTitle) $("catalog-title").textContent = S.catalogTitle;
  if (S.catalogEyebrow) $("catalog-eyebrow").textContent = S.catalogEyebrow;
  $("catalog-sub").textContent = S.catalogSubtitle || "";
  $("catalog-sub").hidden = !S.catalogSubtitle;
  $("catalogo").hidden = products.length === 0;
  $("trabalhos").hidden = portfolio.length === 0;
  renderFilters();
  renderGrid();
  renderPortfolio();
})();
