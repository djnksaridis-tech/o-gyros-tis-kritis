(function () {
  "use strict";
  var M = window.MENU;
  var LANGS = ["el", "en", "ru"];

  // Page texts: [Greek, English, Russian]
  var UI = {
    navMenu: ["Μενού", "Menu", "Меню"],
    navAbout: ["Για εμάς", "About", "О нас"],
    navVisit: ["Βρείτε μας", "Find us", "Как нас найти"],
    order: ["Παραγγελία", "Order", "Заказать"],
    tagline: ["Όλα στα κάρβουνα", "Everything on charcoal", "Всё на углях"],
    heroSub: ["Γύρος, σουβλάκια, σεφταλιές και ποικιλίες στη σχάρα, στην Κάτω Πολεμίδια.",
      "Gyros, souvlaki, sheftalia and grill platters, in Kato Polemidia, Limassol.",
      "Гирос, сувлаки, шефталья и ассорти на гриле, в Като Полемидии, Лимассол."],
    orderOnline: ["Παραγγείλτε online", "Order online", "Заказать онлайн"],
    call: ["Τηλεφωνήστε", "Call", "Позвоните"],
    orderTitle: ["Παραγγελία με διανομή ή για το σπίτι", "Delivery or take away", "Доставка или с собой"],
    orderLead: ["Παραγγείλτε από την εφαρμογή που προτιμάτε, ή πάρτε μας τηλέφωνο και περάστε να το πάρετε.",
      "Order through your favourite app, or call us and pick it up from the shop.",
      "Закажите через любимое приложение или позвоните нам и заберите заказ сами."],
    orderOn: ["Παραγγελία →", "Order now →", "Заказать →"],
    boltHint: ["Αναζητήστε «Ο Γύρος της Κρήτης» στην εφαρμογή", "Search “O Gyros Tis Kritis” in the app", "Найдите «O Gyros Tis Kritis» в приложении"],
    takeaway: ["Take away: τηλεφωνήστε →", "Take away: call us →", "С собой: позвоните →"],
    menuTitle: ["Μενού", "Menu", "Меню"],
    menuLead: ["Όλα ψήνονται στα κάρβουνα. Οι ίδιες τιμές στο κατάστημα και στις εφαρμογές.",
      "Everything is grilled on charcoal. Same prices in the shop and on the apps.",
      "Всё готовится на углях. Цены в заведении и в приложениях одинаковые."],
    aboutTitle: ["Η γεύση της Κρήτης, στη Λεμεσό", "A taste of Crete, in Limassol", "Вкус Крита в Лимассоле"],
    about1: ["Στον Γύρο της Κρήτης όλα ψήνονται στα κάρβουνα: γύρος χοιρινός, κοτόπουλο και βοδινός, σουβλάκια, σεφταλιές, κεμπάπ και πανσέτα.",
      "At O Gyros Tis Kritis everything is cooked over charcoal: pork, chicken and beef gyros, souvlaki, sheftalia, kebab and pork belly.",
      "В O Gyros Tis Kritis всё готовится на углях: свиной, куриный и говяжий гирос, сувлаки, шефталья, кебаб и панчетта."],
    about2: ["Διαλέξτε ελληνική πίτα με πατάτες μέσα, φουσκωτή κυπριακή πίτα, μερίδα με πατάτες ή μια μεγάλη ποικιλία για την παρέα.",
      "Pick a Greek pita with chips inside, a puffy Cyprus pita, a portion with chips, or a big platter to share.",
      "Выбирайте греческую питу с картошкой внутри, пышную кипрскую питу, порцию с картошкой фри или большое ассорти на компанию."],
    f1a: ["Κάρβουνα", "Charcoal", "Угли"],
    f1b: ["σε κάθε κομμάτι κρέας", "for every piece of meat", "для каждого кусочка мяса"],
    f2a: ["3 πίτες", "3 pitas", "3 питы"],
    f2b: ["ελληνική, κυπριακή, ενισχυμένη", "Greek, Cyprus, large", "греческая, кипрская, большая"],
    f3b: ["στο Google Maps", "on Google Maps", "на Google Maps"],
    visitTitle: ["Βρείτε μας", "Find us", "Как нас найти"],
    address: ["Διεύθυνση", "Address", "Адрес"],
    addr: ["Μελίνας Μερκούρη 60, Κάτω Πολεμίδια, 4151 Λεμεσός", "60 Melinas Merkouri, Kato Polemidia, 4151 Limassol", "Мелинас Меркури 60, Като Полемидия, 4151 Лимассол"],
    phone: ["Τηλέφωνο", "Phone", "Телефон"],
    days: ["Ημέρες", "Open", "Дни"],
    daysTxt: ["Δευτέρα – Σάββατο · Κυριακή κλειστά", "Monday – Saturday · closed on Sunday", "Понедельник – суббота · воскресенье выходной"],
    directions: ["Οδηγίες στο Google Maps", "Directions on Google Maps", "Маршрут в Google Maps"],
    // menu sections
    cPita: ["Πίτες", "Pitas", "Питы"],
    cSkep: ["Σκεπαστές", "Skepastes", "Скепасти"],
    cPort: ["Μερίδες", "Portions", "Порции"],
    cPlat: ["Ποικιλίες", "Platters", "Ассорти"],
    cPiece: ["Με το κομμάτι", "By the piece", "Поштучно"],
    cSal: ["Σαλάτες", "Salads", "Салаты"],
    cSide: ["Ορεκτικά & σως", "Sides & dips", "Закуски и соусы"],
    cDrink: ["Ποτά", "Drinks", "Напитки"],
    pitaNote: ["Ίδια τιμή για όλα τα κρέατα της ίδιας πίτας.", "One price per pita size, whatever the filling.", "Одна цена за размер питы, с любой начинкой."],
    piece: ["τεμ.", "pc", "шт."],
    isNew: ["ΝΕΟ", "NEW", "НОВОЕ"]
  };

  var nav = (navigator.language || "el").slice(0, 2);
  var lang = nav === "ru" ? 2 : nav === "el" ? 0 : 1;
  try { var saved = localStorage.getItem("ogk-lang"); if (saved !== null) lang = +saved; } catch (e) {}

  function eur(p) { return p == null ? "" : "€" + p.toFixed(2).replace(".", lang === 1 ? "." : ","); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function tx(t) { return esc(t[lang]); }
  function u(k) { return esc(UI[k][lang]); }
  function newTag(on) { return on ? ' <span class="tag-new">' + u("isNew") + "</span>" : ""; }

  var CATS = [
    { id: "pita", key: "cPita", img: "img/pita-cyprus.jpg", render: pita },
    { id: "skepastes", key: "cSkep", img: "img/skepasti.jpg", render: function () { return cards(M.skepastes); } },
    { id: "portions", key: "cPort", img: "img/portion.jpg", render: portions, note: M.portionsNote },
    { id: "platters", key: "cPlat", img: "img/platter.jpg", render: function () { return cards(M.platters); }, note: M.plattersNote },
    { id: "piece", key: "cPiece", img: "img/piece.jpg", render: function () { return list(M.byPiece); } },
    { id: "salads", key: "cSal", render: function () { return cards(M.salads); } },
    { id: "sides", key: "cSide", render: function () { return list(M.starters); }, note: M.startersNote },
    { id: "drinks", key: "cDrink", render: function () { return list(M.drinks); } }
  ];

  function pita() {
    var h = '<div class="card"><table class="pita"><thead><tr><th></th>';
    M.pitaCols.forEach(function (c, i) { h += "<th>" + tx(c) + "<small>" + tx(M.pitaBlurbs[i]) + "</small></th>"; });
    h += "</tr></thead><tbody>";
    M.pita.forEach(function (r) {
      h += "<tr><td>" + tx(r.name) + (r.sub ? '<span class="sub">' + tx(r.sub) + "</span>" : "") + "</td>";
      r.prices.forEach(function (p) { h += '<td class="price">' + (p == null ? '<span class="dash">–</span>' : eur(p)) + "</td>"; });
      h += "</tr>";
    });
    return h + "</tbody></table></div>";
  }

  function cards(rows) {
    return '<div class="items">' + rows.map(function (r) {
      return '<div class="card item"><div class="item-top"><b>' + tx(r.name) + '</b><span class="price">' + eur(r.price) + "</span></div>" +
        (r.desc ? "<p>" + tx(r.desc) + "</p>" : "") + (r.serves ? '<span class="serves">' + tx(r.serves) + "</span>" : "") + "</div>";
    }).join("") + "</div>";
  }

  function list(rows) {
    return '<div class="card list">' + rows.map(function (r) {
      var price = r.price == null ? '<span class="sub">' + tx(M.ask) + "</span>" : '<span class="price">' + eur(r.price) + "</span>";
      return '<div class="row"><span>' + tx(r.name) + newTag(r.new) + "</span>" + price + "</div>";
    }).join("") + "</div>";
  }

  function group(g) {
    return '<div class="card"><div class="group-price"><span class="price">' + eur(g.price) + "</span></div>" +
      '<div class="list">' + g.items.map(function (it) {
        return '<div class="row"><span>' + esc(it[lang]) + newTag(it[3]) + "</span></div>";
      }).join("") + "</div></div>";
  }

  function portions() {
    return '<div class="portions-grid">' + group(M.portions) + group(M.portionsPlus) + "</div>";
  }

  function render() {
    document.documentElement.lang = LANGS[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (UI[k]) el.textContent = UI[k][lang]; });
    document.querySelectorAll("[data-m]").forEach(function (el) { el.textContent = M[el.getAttribute("data-m")][lang]; });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.lang === lang ? "true" : "false"); });

    document.getElementById("tabs").innerHTML = CATS.map(function (c) {
      return '<button data-go="' + c.id + '">' + u(c.key) + "</button>";
    }).join("");
    document.getElementById("menu-body").innerHTML = CATS.map(function (c) {
      var note = c.id === "pita" ? UI.pitaNote : c.note;
      return '<div class="cat" id="cat-' + c.id + '"><div class="cat-head"><div><h3>' + u(c.key) + "</h3>" +
        (note ? '<p class="note">' + tx(note) + "</p>" : "") + "</div>" +
        (c.img ? '<img src="' + c.img + '" alt="" loading="lazy">' : "") + "</div>" + c.render() + "</div>";
    }).join("");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (b) { lang = +b.dataset.lang; try { localStorage.setItem("ogk-lang", lang); } catch (x) {} render(); return; }
    var t = e.target.closest("[data-go]");
    if (t) { document.getElementById("cat-" + t.dataset.go).scrollIntoView({ behavior: "smooth" }); }
  });

  // highlight the tab of the section in view
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var id = en.target.id.slice(4);
      document.querySelectorAll("#tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.go === id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  function watch() { document.querySelectorAll(".cat").forEach(function (c) { obs.observe(c); }); }

  document.getElementById("yr").textContent = new Date().getFullYear();
  render(); watch();
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setTimeout(watch, 0); }); });
})();
