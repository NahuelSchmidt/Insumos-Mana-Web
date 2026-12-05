/* Catálogo Insumos Mana: filtros por rubro, buscador y lista de cotización por WhatsApp */
(function () {
  "use strict";

  var meta = window.CATALOG_META || {};
  var categories = window.CATALOG_CATEGORIES || [];
  var products = window.CATALOG_PRODUCTS || [];
  var icons = window.MANA_ICONS || {};
  var phone = (meta.whatsappPhone || "5492975815516").replace(/\D/g, "");
  var STORAGE_KEY = "mana-cotizacion";

  var state = { cat: "all", q: "", list: loadList() };

  // catalogo.html?rubro=neumaticos abre directamente ese rubro
  var urlRubro = new URLSearchParams(location.search).get("rubro");
  if (urlRubro && categories.some(function (c) { return c.id === urlRubro; })) state.cat = urlRubro;
  function syncUrl() {
    var url = state.cat === "all" ? location.pathname : location.pathname + "?rubro=" + state.cat;
    history.replaceState(null, "", url);
  }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("catalogGrid");
  var tabs = $("catalogFilters");
  var search = $("catalogSearch");
  var count = $("catalogCount");
  var empty = $("catalogEmpty");

  var WA_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.59-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.22-3.74.99 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.8 9.8 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.49-8.41"/></svg>';

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(str) {
    return String(str || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function waLink(text) {
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  }
  function categoryName(id) {
    var c = categories.find(function (x) { return x.id === id; });
    return c ? c.short || c.name : "";
  }
  function byId(id) {
    return products.find(function (p) { return p.id === id; });
  }

  function loadList() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter(function (id) { return byId(id); }) : [];
    } catch (e) {
      return [];
    }
  }
  function saveList() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.list)); } catch (e) { /* sin almacenamiento */ }
  }

  /* ---------- encabezado ---------- */
  if (meta.heading) $("catalogHeading").textContent = meta.heading;
  if (meta.subheading) $("catalogSubheading").textContent = meta.subheading;

  /* ---------- filtros ---------- */
  function renderTabs() {
    var all = [{ id: "all", label: "Todos", n: products.length }].concat(
      categories.map(function (c) {
        return {
          id: c.id,
          label: c.short || c.name,
          n: products.filter(function (p) { return p.categoryId === c.id; }).length,
        };
      })
    );
    tabs.innerHTML = all
      .filter(function (t) { return t.n > 0; })
      .map(function (t) {
        return (
          '<button type="button" role="tab" class="cat-tab" data-cat="' + t.id + '" aria-selected="' +
          (state.cat === t.id) + '">' + esc(t.label) + "<small>" + t.n + "</small></button>"
        );
      })
      .join("");
  }
  tabs.addEventListener("click", function (e) {
    var btn = e.target.closest(".cat-tab");
    if (!btn) return;
    state.cat = btn.getAttribute("data-cat");
    syncUrl();
    renderTabs();
    renderGrid();
    btn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });

  var searchTimer;
  search.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = norm(search.value.trim());
      renderGrid();
    }, 120);
  });

  /* ---------- productos ---------- */
  function filtered() {
    return products.filter(function (p) {
      if (state.cat !== "all" && p.categoryId !== state.cat) return false;
      if (!state.q) return true;
      return norm(p.name + " " + p.description + " " + categoryName(p.categoryId)).indexOf(state.q) !== -1;
    });
  }

  function priceHtml(price) {
    if (price === null || price === undefined || price === "") return '<p class="product__price">Consultá precio</p>';
    var txt = typeof price === "number"
      ? new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price)
      : String(price);
    return '<p class="product__price"><strong>' + esc(txt) + "</strong></p>";
  }

  function cardHtml(p, i) {
    var inList = state.list.indexOf(p.id) !== -1;
    var media = p.image && String(p.image).trim()
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">'
      : '<div class="product__ph" aria-hidden="true">' + (icons[p.categoryId] || "") + "</div>";
    return (
      '<article class="product' + (inList ? " is-selected" : "") + '" data-id="' + esc(p.id) + '" style="animation-delay:' + Math.min(i, 12) * 25 + 'ms">' +
        '<div class="product__media">' + media + "</div>" +
        '<div class="product__body">' +
          '<p class="product__cat">' + esc(categoryName(p.categoryId)) + "</p>" +
          '<h3 class="product__name">' + esc(p.name) + "</h3>" +
          '<p class="product__desc">' + esc(p.description) + "</p>" +
          priceHtml(p.price) +
          '<div class="product__actions">' +
            '<button type="button" class="btn btn--outline product__add" aria-pressed="' + inList + '">' +
              (inList ? "En tu lista ✓" : "Agregar a la lista") +
            "</button>" +
            '<a class="btn product__wa" href="' + waLink("Hola, quiero consultar por: " + p.name) +
              '" target="_blank" rel="noopener" aria-label="Consultar ' + esc(p.name) + ' por WhatsApp">' + WA_ICON + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderGrid() {
    var list = filtered();
    grid.innerHTML = list.map(cardHtml).join("");
    empty.hidden = list.length > 0;
    count.textContent = list.length === 1 ? "1 producto" : list.length + " productos";
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".product__add");
    if (!btn) return;
    var card = btn.closest(".product");
    var id = card.getAttribute("data-id");
    var idx = state.list.indexOf(id);
    if (idx === -1) state.list.push(id); else state.list.splice(idx, 1);
    var on = idx === -1;
    card.classList.toggle("is-selected", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "En tu lista ✓" : "Agregar a la lista";
    saveList();
    renderQuote();
  });

  /* ---------- lista de cotización ---------- */
  var bar = $("quoteBar");
  var panel = $("quotePanel");
  var toggle = $("quoteToggle");
  var waFloat = document.querySelector(".wa-float");

  function renderQuote() {
    var n = state.list.length;
    bar.classList.toggle("is-visible", n > 0);
    if (waFloat) waFloat.classList.toggle("is-lifted", n > 0);
    $("quoteCount").textContent = n;
    toggle.lastElementChild.textContent = n === 1 ? "producto en tu lista" : "productos en tu lista";
    $("quoteList").innerHTML = state.list
      .map(function (id) {
        var p = byId(id);
        return "<li><span>" + esc(p.name) + '</span><button type="button" data-remove="' + esc(id) + '">Quitar</button></li>';
      })
      .join("");
    var msg = "Hola, quiero pedir cotización de los siguientes productos:\n" +
      state.list.map(function (id) { return "• " + byId(id).name; }).join("\n");
    $("quoteSend").href = waLink(msg);
    if (!n) setPanel(false);
  }
  function setPanel(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () { setPanel(panel.hidden); });
  $("quoteList").addEventListener("click", function (e) {
    var id = e.target.getAttribute("data-remove");
    if (!id) return;
    state.list = state.list.filter(function (x) { return x !== id; });
    saveList();
    renderQuote();
    renderGrid();
  });
  $("quoteClear").addEventListener("click", function () {
    state.list = [];
    saveList();
    renderQuote();
    renderGrid();
  });

  renderTabs();
  renderGrid();
  renderQuote();

  // si se entró con un rubro, mostrar la pestaña activa
  if (state.cat !== "all") {
    var active = tabs.querySelector('[aria-selected="true"]');
    if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
  }
})();
