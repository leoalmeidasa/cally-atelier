(() => {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  const waUrl = (msg) => `https://wa.me/${S.phone}?text=${encodeURIComponent(msg)}`;
  const KINDS = {
    product: { label: "Quero este" },
    portfolio: { label: "Quero um assim" },
  };
  const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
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
        el("button", {
          class: "btn btn-primary btn-sm",
          type: "button",
          onclick: () => openOrder(p, kind),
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
  let current = { product: null, kind: "product", index: 0 };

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
    current = { product: p, kind, index: 0 };
    $("lb-title").textContent = p.name;
    $("lb-desc").textContent = p.description || "";
    $("lb-price").textContent = p.price || "";
    $("lb-wa-label").textContent = KINDS[kind].label;
    showMedia();
    lb.showModal();
  }

  function closeLightbox() {
    lb.close();
  }

  lb.addEventListener("close", () => $("lb-media").replaceChildren());
  $("lb-close").addEventListener("click", closeLightbox);
  $("lb-wa").addEventListener("click", () => {
    closeLightbox();
    openOrder(current.product, current.kind);
  });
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

  // ---------- Formulário de pedido ----------
  const od = $("order");
  const form = $("order-form");
  let order = { product: null, kind: "product" };

  // Preço: unidade (com faixas por quantidade) ou pacotes fechados
  function quote(p, qty, packIndex) {
    const pr = p.pricing;
    if (!pr) return null;
    if (pr.packs) {
      const pack = pr.packs[packIndex] || pr.packs[0];
      return {
        unit: pack.price,
        unitLabel: `Pacote ${pack.qty} un.`,
        qtyText: `${qty} pacote${qty > 1 ? "s" : ""} de ${pack.qty} un. (${qty * pack.qty} un.)`,
        total: pack.price * qty,
      };
    }
    const tier = (pr.tiers || [])
      .filter((t) => qty >= t.from)
      .sort((a, b) => b.from - a.from)[0];
    const unit = tier ? tier.unit : pr.unit;
    return {
      unit,
      unitLabel: tier ? `Valor unitário (a partir de ${tier.from} un.)` : "Valor unitário",
      qtyText: `${qty} un.`,
      total: unit * qty,
    };
  }

  const minQty = (p) => (p.pricing && !p.pricing.packs && p.pricing.min) || 1;
  const qtyValue = () => Math.max(0, parseInt($("o-qty").value, 10) || 0);
  const delivery = () => form.querySelector('input[name="o-delivery"]:checked').value;

  function updateSummary() {
    const p = order.product;
    const q = quote(p, qtyValue(), $("o-pack").selectedIndex);
    $("o-summary").hidden = !q;
    if (q) {
      $("o-unit-label").textContent = q.unitLabel;
      $("o-unit").textContent = brl(q.unit);
      $("o-total").textContent = brl(q.total);
    }
    const isDelivery = delivery() === "Entrega";
    $("f-address").hidden = !isDelivery;
    $("o-address").required = isDelivery;
    $("o-freight").hidden = !isDelivery;
  }

  function openOrder(p, kind) {
    order = { product: p, kind };
    const pr = p.pricing;
    const isQuote = !pr;
    const thumb = (p.media || []).find((m) => m.type === "image" || m.poster);

    form.reset();
    $("o-error").textContent = "";
    $("order-title").textContent = p.name;
    $("order-kind").textContent = isQuote ? "Pedido de orçamento" : "Seu pedido";
    $("order-thumb").hidden = !thumb;
    if (thumb) $("order-thumb").src = thumb.type === "image" ? thumb.src : thumb.poster;

    // Pacotes
    $("f-pack").hidden = !(pr && pr.packs);
    $("o-pack").replaceChildren(...((pr && pr.packs) || []).map((k) =>
      el("option", { text: `${k.qty} unidades · ${brl(k.price)}` })));

    // Quantidade
    const min = minQty(p);
    $("o-qty").min = min;
    $("o-qty").value = min;
    $("o-qty-label").textContent = pr && pr.packs ? "Quantos pacotes?" : "Quantidade (unidades)";
    const hints = [];
    if (min > 1) hints.push(`Pedido mínimo: ${min} unidades.`);
    for (const t of (pr && pr.tiers) || []) hints.push(`A partir de ${t.from} un.: ${brl(t.unit)} cada.`);
    $("o-qty-hint").textContent = hints.join(" ");
    $("o-qty-hint").hidden = hints.length === 0;

    // Dados salvos do último pedido neste aparelho
    try {
      const saved = JSON.parse(localStorage.getItem("cally-cliente") || "{}");
      if (saved.name) $("o-name").value = saved.name;
      if (saved.address) $("o-address").value = saved.address;
    } catch (_) {}

    const today = new Date();
    $("o-date").min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

    updateSummary();
    od.showModal();
  }

  function orderCode() {
    const d = new Date();
    const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const rnd = Math.random().toString(36).slice(2, 5).toUpperCase();
    return `CA${ymd}-${rnd}`;
  }

  function buildMessage() {
    const p = order.product;
    const qty = qtyValue();
    const q = quote(p, qty, $("o-pack").selectedIndex);
    const date = $("o-date").value ? $("o-date").value.split("-").reverse().join("/") : "";
    const lines = [
      q ? "*Novo pedido · Cally Atelier*" : "*Pedido de orçamento · Cally Atelier*",
      `Pedido: #${orderCode()}`,
      "",
      `*Produto:* ${p.name}`,
      `*Quantidade:* ${q ? q.qtyText : `${qty} un.`}`,
    ];
    if (q) {
      lines.push(`*${q.unitLabel}:* ${brl(q.unit)}`);
      lines.push(`*Total:* ${brl(q.total)}`);
    }
    lines.push("");
    const custom = $("o-custom").value.trim();
    if (custom) lines.push(`*Personalização:* ${custom}`);
    lines.push(`*Cliente:* ${$("o-name").value.trim()}`);
    lines.push(`*Recebimento:* ${delivery()}`);
    if (delivery() === "Entrega") lines.push(`*Endereço:* ${$("o-address").value.trim()}`);
    if (date) lines.push(`*Para quando:* ${date}`);
    const notes = $("o-notes").value.trim();
    if (notes) lines.push(`*Observações:* ${notes}`);
    lines.push("");
    if (q && delivery() === "Entrega") lines.push("_Valor sem frete._");
    lines.push("Aguardo a confirmação 😊");
    return lines.join("\n");
  }

  function validate() {
    const qty = qtyValue();
    const min = minQty(order.product);
    if (qty < min) return { field: "o-qty", msg: `A quantidade mínima é ${min}.` };
    if (!$("o-name").value.trim()) return { field: "o-name", msg: "Informe seu nome." };
    if (delivery() === "Entrega" && !$("o-address").value.trim())
      return { field: "o-address", msg: "Informe o endereço de entrega, ou escolha Retirada." };
    return null;
  }

  form.addEventListener("input", updateSummary);
  form.addEventListener("change", updateSummary);
  $("o-minus").addEventListener("click", () => {
    $("o-qty").value = Math.max(minQty(order.product), qtyValue() - 1);
    updateSummary();
  });
  $("o-plus").addEventListener("click", () => {
    $("o-qty").value = qtyValue() + 1;
    updateSummary();
  });
  $("order-close").addEventListener("click", () => od.close());
  od.addEventListener("click", (e) => { if (e.target === od) od.close(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      $("o-error").textContent = err.msg;
      $(err.field).focus();
      return;
    }
    $("o-error").textContent = "";
    try {
      localStorage.setItem("cally-cliente", JSON.stringify({
        name: $("o-name").value.trim(),
        address: $("o-address").value.trim(),
      }));
    } catch (_) {}
    const url = waUrl(buildMessage());
    // "noopener" faz window.open devolver null; por isso o opener é limpo depois
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    od.close();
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
