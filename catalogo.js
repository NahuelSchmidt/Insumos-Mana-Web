(function () {
  const meta = window.CATALOG_META || {};
  const categories = window.CATALOG_CATEGORIES || [];
  const products = window.CATALOG_PRODUCTS || [];
  const phone = (meta.whatsappPhone || "5492975815516").replace(/\D/g, "");

  function whatsappHref(productName) {
    const text = "Hola, quiero consultar por " + productName;
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  }

  function setHeaderCopy() {
    if (meta.pageTitle) {
      document.title = meta.pageTitle + " | Insumos Mana";
    }
    var h = document.getElementById("catalogHeading");
    var s = document.getElementById("catalogSubheading");
    if (h && meta.heading) h.textContent = meta.heading;
    if (s && meta.subheading) s.textContent = meta.subheading;
  }

  var activeCategoryId = "all";

  function categoryLabel(id) {
    var c = categories.find(function (x) {
      return x.id === id;
    });
    return c ? c.name : id;
  }

  function filteredProducts() {
    if (activeCategoryId === "all") return products;
    return products.filter(function (p) {
      return p.categoryId === activeCategoryId;
    });
  }

  function renderFilters() {
    var el = document.getElementById("catalogFilters");
    if (!el) return;

    var chips = [
      '<button type="button" data-cat="all" class="catalog-filter-btn px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ',
      activeCategoryId === "all"
        ? "bg-blue-600 text-white shadow-md"
        : "bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:text-blue-600",
      '">Todos</button>',
    ].join("");

    categories.forEach(function (cat) {
      var on = activeCategoryId === cat.id;
      chips +=
        '<button type="button" data-cat="' +
        cat.id +
        '" class="catalog-filter-btn px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ' +
        (on
          ? "bg-blue-600 text-white shadow-md"
          : "bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:text-blue-600") +
        '">' +
        (cat.short || cat.name) +
        "</button>";
    });

    el.innerHTML = chips;

    el.querySelectorAll(".catalog-filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategoryId = btn.getAttribute("data-cat") || "all";
        renderFilters();
        renderGrid();
      });
    });
  }

  function priceBlock(price) {
    if (price === null || price === undefined || price === "")
      return '<p class="text-sm font-semibold text-blue-600 mt-1">Consultá precio</p>';
    if (typeof price === "number")
      return (
        '<p class="text-lg font-bold text-gray-900 mt-1">' +
        new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(
          price
        ) +
        "</p>"
      );
    return '<p class="text-lg font-bold text-gray-900 mt-1">' + String(price) + "</p>";
  }

  function renderGrid() {
    var grid = document.getElementById("catalogGrid");
    var empty = document.getElementById("catalogEmpty");
    if (!grid) return;

    var list = filteredProducts();
    if (!list.length) {
      grid.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
      return;
    }
    if (empty) empty.classList.add("hidden");

    var html = "";
    list.forEach(function (p, i) {
      var delay = Math.min(8, i % 9) * 50;
      var imgHtml;
      if (p.image && String(p.image).trim()) {
        imgHtml =
          '<img src="' +
          p.image +
          '" alt="" class="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy">';
      } else {
        imgHtml =
          '<div class="w-full h-52 bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center text-center px-4">' +
          '<span class="text-gray-500 text-sm font-medium">Imagen pendiente</span>' +
          '<span class="text-gray-400 text-xs mt-1">Asigná la ruta en catalog-data.js</span>' +
          "</div>";
      }

      html +=
        '<article class="group bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden card-hover animate-fade-in-up flex flex-col h-full" style="animation-delay: ' +
        delay +
        'ms; animation-fill-mode: forwards;">' +
        '<div class="overflow-hidden catalog-card-notch">' +
        imgHtml +
        "</div>" +
        '<div class="p-6 flex flex-col flex-grow">' +
        '<p class="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">' +
        categoryLabel(p.categoryId) +
        "</p>" +
        '<h3 class="text-xl font-bold text-gray-900 mb-2 leading-snug">' +
        p.name +
        "</h3>" +
        '<p class="text-gray-600 text-sm leading-relaxed flex-grow mb-4">' +
        p.description +
        "</p>" +
        priceBlock(p.price) +
        '<a href="' +
        whatsappHref(p.name) +
        '" target="_blank" rel="noopener noreferrer" class="mt-5 w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-md">' +
        '<svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
        "Consultar por WhatsApp" +
        "</a>" +
        "</div>" +
        "</article>";
    });

    grid.innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", function () {
    setHeaderCopy();
    renderFilters();
    renderGrid();
  });
})();
