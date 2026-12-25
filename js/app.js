/* ============================================================
   Lalibela — static site logic
   ============================================================ */

/* 🔗 CONNECT YOUR ORDERING SYSTEM HERE (ChoiceQR / Menuthere / etc.) */
const ORDER_URL = ""; // e.g. "https://lalibela.menuthere.com" — leave empty for demo

/* 📧 Reservation fallback (mailto). Replace with Formspree endpoint later. */
const RESERVE_EMAIL = "hello@lalibela-basel.ch";

/* ============================================================
   TRANSLATIONS
   ============================================================ */
const I18N = {
  en: {
    "nav.menu":"Menu","nav.order":"Order","nav.coffee":"Coffee Ceremony",
    "nav.gallery":"Gallery","nav.visit":"Visit","nav.reserve":"Reserve","nav.cta":"Order Direct",

    "hero.kicker":"Basel · Ethiopian Kitchen",
    "hero.title":"Injera is not a dish.<br><em>It is the table.</em>",
    "hero.sub":"Ethiopian hospitality in the heart of Basel. Shared platters, slow coffee, and a table that always makes room.",
    "hero.cta1":"Order Direct","hero.cta2":"Reserve a Table",

    "pillars.kicker":"Three things we do not compromise",
    "pillars.title":"The house",
    "p1.title":"The Injera",
    "p1.text":"Fermented teff, three days in the making, baked on a clay plate. It is plate, bread and spoon at once.",
    "p2.title":"The Coffee Ceremony",
    "p2.text":"Green beans roasted over charcoal, frankincense in the air, three rounds: Abol, Tona, Baraka.",
    "p3.title":"The Sharing",
    "p3.text":"One platter, many hands. In Ethiopia you do not eat alone — you eat together.",

    "menu.kicker":"Menu","menu.title":"What is on the table",
    "menu.note":"Everything is served with injera. Dishes are made to be shared — order a platter, not a plate.",

    "order.kicker":"Direct Ordering","order.title":"Order directly from us.",
    "order.text":"Pickup, delivery, or order at your table. No marketplace, no commission, no middleman — the money reaches the kitchen.",
    "order.pay":"We accept",
    "order.b1t":"Pickup","order.b1d":"Order ahead, collect at the counter. Ready in about 20 minutes.",
    "order.b2t":"Delivery","order.b2d":"Within Basel city. Flat fee, no hidden markup on the food.",
    "order.b3t":"At the Table","order.b3d":"Scan, order, and the kitchen receives it directly — no app install.",
    "order.btn":"Start Your Order",
    "order.hint":"You will be taken to our ordering system. Payments are processed there, not on this website.",

    "coffee.kicker":"Buna","coffee.title":"The Coffee Ceremony",
    "coffee.lead":"Coffee is not served here. It is performed — roasted, brewed and poured in front of you, in three rounds that each mean something different.",
    "c1.d":"The first and strongest round. The one that wakes the room and opens the conversation.",
    "c2.d":"The second round, softer. The one where people stop being polite and start being honest.",
    "c3.d":"The third round — the blessing. You stay for this one.",
    "coffee.note":"Available by reservation and as an add-on to a shared platter. Ask us — we will not rush it.",

    "gallery.kicker":"Photography","gallery.title":"The room, the platter, the pour",

    "visit.kicker":"Find us","visit.title":"Visit",
    "visit.addr.l":"Address","visit.addr.v":"Street & number, 40xx Basel",
    "visit.phone.l":"Phone","visit.phone.v":"+41 00 000 00 00",
    "visit.hours.l":"Hours",
    "visit.d1":"Monday","visit.d2":"Tuesday – Thursday","visit.d3":"Friday – Saturday","visit.d4":"Sunday",
    "visit.closed":"Closed",

    "reserve.kicker":"Reservations","reserve.title":"Book a table",
    "reserve.text":"Tell us when and how many. We will confirm by phone or email within the day.",
    "reserve.name":"Name","reserve.phone":"Phone","reserve.party":"Guests",
    "reserve.date":"Date","reserve.time":"Time",
    "reserve.notes":"Coffee ceremony, dietary notes","reserve.submit":"Send request",
    "reserve.note":"This opens your email client with the request pre-filled.",

    "footer.tag":"Ethiopian kitchen · Basel","footer.contact":"Contact",
    "footer.follow":"Follow","footer.rights":"© <span id=\"year\"></span> Lalibela Basel",

    "toast.order":"Ordering system not connected yet. Set ORDER_URL in js/app.js.",
    "toast.reserve":"Opening your email client…",
    "toast.reserveErr":"Please fill in name, phone, date and time."
  },

  de: {
    "nav.menu":"Speisekarte","nav.order":"Bestellen","nav.coffee":"Kaffeezeremonie",
    "nav.gallery":"Galerie","nav.visit":"Besuch","nav.reserve":"Reservieren","nav.cta":"Direkt bestellen",

    "hero.kicker":"Basel · Äthiopische Küche",
    "hero.title":"Injera ist kein Gericht.<br><em>Sie ist der Tisch.</em>",
    "hero.sub":"Äthiopische Gastfreundschaft im Herzen Basels. Geteilte Platten, langsamer Kaffee und ein Tisch, der immer Platz macht.",
    "hero.cta1":"Direkt bestellen","hero.cta2":"Tisch reservieren",

    "pillars.kicker":"Drei Dinge, bei denen wir keine Kompromisse machen",
    "pillars.title":"Das Haus",
    "p1.title":"Die Injera",
    "p1.text":"Fermentierter Teff, drei Tage gereift, auf der Tonplatte gebacken. Sie ist Teller, Brot und Löffel zugleich.",
    "p2.title":"Die Kaffeezeremonie",
    "p2.text":"Grüne Bohnen über Holzkohle geröstet, Weihrauch in der Luft, drei Runden: Abol, Tona, Baraka.",
    "p3.title":"Das Teilen",
    "p3.text":"Eine Platte, viele Hände. In Äthiopien isst man nicht allein — man isst zusammen.",

    "menu.kicker":"Speisekarte","menu.title":"Was auf den Tisch kommt",
    "menu.note":"Alles wird mit Injera serviert. Die Gerichte sind zum Teilen gedacht — bestellen Sie eine Platte, keinen Teller.",

    "order.kicker":"Direktbestellung","order.title":"Bestellen Sie direkt bei uns.",
    "order.text":"Abholung, Lieferung oder direkt am Tisch. Kein Marktplatz, keine Provision, kein Zwischenhändler — das Geld kommt in der Küche an.",
    "order.pay":"Wir akzeptieren",
    "order.b1t":"Abholung","order.b1d":"Vorbestellen, am Tresen abholen. In rund 20 Minuten bereit.",
    "order.b2t":"Lieferung","order.b2d":"Innerhalb der Stadt Basel. Pauschalgebühr, kein Aufschlag auf das Essen.",
    "order.b3t":"Am Tisch","order.b3d":"Scannen, bestellen, die Küche erhält es direkt — ohne App-Installation.",
    "order.btn":"Bestellung starten",
    "order.hint":"Sie werden zu unserem Bestellsystem weitergeleitet. Zahlungen werden dort abgewickelt, nicht auf dieser Website.",

    "coffee.kicker":"Buna","coffee.title":"Die Kaffeezeremonie",
    "coffee.lead":"Kaffee wird hier nicht serviert. Er wird zelebriert — vor Ihnen geröstet, gebrüht und eingeschenkt, in drei Runden, die jeweils etwas anderes bedeuten.",
    "c1.d":"Die erste und stärkste Runde. Die, die den Raum weckt und das Gespräch beginnt.",
    "c2.d":"Die zweite Runde, weicher. Die, in der man aufhört, höflich zu sein, und anfängt, ehrlich zu sein.",
    "c3.d":"Die dritte Runde — der Segen. Für diese bleiben Sie.",
    "coffee.note":"Auf Reservation und als Ergänzung zu einer geteilten Platte erhältlich. Fragen Sie uns — wir werden uns nicht beeilen.",

    "gallery.kicker":"Fotografie","gallery.title":"Der Raum, die Platte, das Einschenken",

    "visit.kicker":"Finden Sie uns","visit.title":"Besuch",
    "visit.addr.l":"Adresse","visit.addr.v":"Strasse & Nr., 40xx Basel",
    "visit.phone.l":"Telefon","visit.phone.v":"+41 00 000 00 00",
    "visit.hours.l":"Öffnungszeiten",
    "visit.d1":"Montag","visit.d2":"Dienstag – Donnerstag","visit.d3":"Freitag – Samstag","visit.d4":"Sonntag",
    "visit.closed":"Geschlossen",

    "reserve.kicker":"Reservationen","reserve.title":"Tisch reservieren",
    "reserve.text":"Sagen Sie uns, wann und wie viele. Wir bestätigen noch am selben Tag per Telefon oder E-Mail.",
    "reserve.name":"Name","reserve.phone":"Telefon","reserve.party":"Gäste",
    "reserve.date":"Datum","reserve.time":"Uhrzeit",
    "reserve.notes":"Kaffeezeremonie, Ernährungshinweise","reserve.submit":"Anfrage senden",
    "reserve.note":"Dies öffnet Ihr E-Mail-Programm mit der vorausgefüllten Anfrage.",

    "footer.tag":"Äthiopische Küche · Basel","footer.contact":"Kontakt",
    "footer.follow":"Folgen","footer.rights":"© <span id=\"year\"></span> Lalibela Basel",

    "toast.order":"Bestellsystem noch nicht verbunden. ORDER_URL in js/app.js setzen.",
    "toast.reserve":"Ihr E-Mail-Programm wird geöffnet…",
    "toast.reserveErr":"Bitte Name, Telefon, Datum und Uhrzeit ausfüllen."
  }
};

/* ============================================================
   MENU DATA
   ============================================================ */
const CATS = [
  { id:"begin",  en:"To Begin",              de:"Zum Anfang" },
  { id:"shared", en:"The Shared Platter",    de:"Die geteilte Platte" },
  { id:"veg",    en:"Vegetarian & Vegan",    de:"Vegetarisch & Vegan" },
  { id:"coffee", en:"The Coffee Ceremony",   de:"Die Kaffeezeremonie" }
];

const MENU = [
  { cat:"begin", price:9,  tags:["v"],
    en:["Sambusa","Three pastries filled with spiced lentils or beef, fried to order."],
    de:["Sambusa","Drei Teigtaschen mit gewürzten Linsen oder Rindfleisch, frisch frittiert."] },

  { cat:"begin", price:12, tags:["v","gf"],
    en:["Azifa","Green lentil salad with mustard, onion and green chilli."],
    de:["Azifa","Grüner Linsensalat mit Senf, Zwiebel und grüner Chili."] },

  { cat:"begin", price:11, tags:["v","gf"],
    en:["Timatim Salata","Tomato, red onion, jalapeño, lemon and olive oil."],
    de:["Timatim Salata","Tomate, rote Zwiebel, Jalapeño, Zitrone und Olivenöl."] },

  { cat:"shared", price:68, tags:[],
    en:["Lalibela Platter — for two","Our full table: doro wat, misir wat, gomen, shiro, salad and injera. The way it is meant to be eaten."],
    de:["Lalibela-Platte — für zwei","Unser ganzer Tisch: Doro Wat, Misir Wat, Gomen, Shiro, Salat und Injera. So wie es gedacht ist."] },

  { cat:"shared", price:32, tags:["spicy"],
    en:["Doro Wat","Chicken stewed slowly in berbere and red onion, with a boiled egg."],
    de:["Doro Wat","Hähnchen langsam in Berbere und roter Zwiebel geschmort, mit einem gekochten Ei."] },

  { cat:"shared", price:30, tags:["spicy"],
    en:["Kitfo","Minced beef with mitmita and clarified butter — served raw or lightly warmed."],
    de:["Kitfo","Rinderhack mit Mitmita und geklärter Butter — roh oder leicht erwärmt."] },

  { cat:"veg", price:29, tags:["v"],
    en:["Beyaynetu","The vegetarian sampler: every vegetable dish on one platter. For one, generously."],
    de:["Beyaynetu","Die vegetarische Auswahl: alle Gemüsegerichte auf einer Platte. Für eine Person, grosszügig."] },

  { cat:"veg", price:24, tags:["v","gf"],
    en:["Misir Wat","Red lentils simmered in berbere and onion."],
    de:["Misir Wat","Rote Linsen in Berbere und Zwiebel geschmort."] },

  { cat:"veg", price:22, tags:["v","gf"],
    en:["Gomen","Collard greens with garlic, ginger and a little chilli."],
    de:["Gomen","Grünkohl mit Knoblauch, Ingwer und etwas Chili."] },

  { cat:"veg", price:21, tags:["v","gf"],
    en:["Shiro","Ground chickpea stew, the quiet comfort of the table."],
    de:["Shiro","Kichererbseneintopf, der leise Trost des Tisches."] },

  { cat:"veg", price:22, tags:["v","gf"],
    en:["Atkilt Wot","Cabbage, carrot and potato with turmeric and ginger."],
    de:["Atkilt Wot","Kohl, Karotte und Kartoffel mit Kurkuma und Ingwer."] },

  { cat:"coffee", price:18, tags:["v"],
    en:["Full Ceremony — per person","Abol, Tona, Baraka. Roasted at the table, poured three times."],
    de:["Vollständige Zeremonie — pro Person","Abol, Tona, Baraka. Am Tisch geröstet, dreimal eingeschenkt."] },

  { cat:"coffee", price:12, tags:["v"],
    en:["Jebena Buna","A single round from the clay pot, with frankincense."],
    de:["Jebena Buna","Eine Runde aus dem Tonkrug, mit Weihrauch."] }
];

const TAGS = { v: { en:"v", de:"v" }, gf: { en:"gf", de:"gf" }, spicy: { en:"spicy", de:"scharf" } };

/* ============================================================
   STATE
   ============================================================ */
let currentLang = localStorage.getItem("lalibela-lang") || "en";

/* ============================================================
   APPLY TRANSLATIONS
   ============================================================ */
function applyLang(lang){
  currentLang = lang;
  localStorage.setItem("lalibela-lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = I18N[lang][key];
    if (val !== undefined) el.innerHTML = val;
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  renderMenu();
  stampYear();
}

/* ============================================================
   RENDER MENU
   ============================================================ */
function renderMenu(){
  const root = document.getElementById("menu-root");
  if (!root) return;
  const lang = currentLang;

  root.innerHTML = CATS.map(cat => {
    const items = MENU.filter(m => m.cat === cat.id);
    if (!items.length) return "";

    const rows = items.map(item => {
      const [name, desc] = item[lang];
      const tags = item.tags.map(t =>
        `<span class="tag ${t === "spicy" ? "spicy" : ""}">${TAGS[t][lang]}</span>`
      ).join("");

      return `
        <div class="menu-item">
          <div class="mi-name">${name} ${tags}</div>
          <div class="mi-price">CHF ${item.price}</div>
          <div class="mi-desc">${desc}</div>
        </div>`;
    }).join("");

    return `
      <div class="menu-cat">
        <h3 class="menu-cat-title">${cat[lang]}</h3>
        ${rows}
      </div>`;
  }).join("");
}

/* ============================================================
   YEAR IN FOOTER
   ============================================================ */
function stampYear(){
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer;
function toast(msg){
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3400);
}

/* ============================================================
   ORDER BUTTONS
   ============================================================ */
function handleOrder(){
  if (ORDER_URL){
    window.open(ORDER_URL, "_blank", "noopener");
  } else {
    toast(I18N[currentLang]["toast.order"]);
    document.getElementById("order")?.scrollIntoView({ behavior:"smooth" });
  }
}

/* ============================================================
   RESERVATION FORM (mailto fallback)
   ============================================================ */
function handleReserve(e){
  e.preventDefault();
  const f = e.target;
  const data = {
    name:  f.name.value.trim(),
    phone: f.phone.value.trim(),
    party: f.party.value,
    date:  f.date.value,
    time:  f.time.value,
    notes: f.notes.value.trim()
  };

  if (!data.name || !data.phone || !data.date || !data.time){
    toast(I18N[currentLang]["toast.reserveErr"]);
    return;
  }

  const subject = currentLang === "de"
    ? `Reservationsanfrage — ${data.name}, ${data.party} Personen`
    : `Reservation request — ${data.name}, party of ${data.party}`;

  const body =
    `Name: ${data.name}\n` +
    `Phone: ${data.phone}\n` +
    `Guests: ${data.party}\n` +
    `Date: ${data.date}\n` +
    `Time: ${data.time}\n` +
    `Notes: ${data.notes || "—"}`;

  toast(I18N[currentLang]["toast.reserve"]);
  window.location.href =
    `mailto:${RESERVE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* ============================================================
   HEADER + BURGER + REVEAL
   ============================================================ */
function initUI(){
  const header = document.querySelector(".site-header");
  const burger = document.getElementById("burger");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive:true });

  burger?.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav a").forEach(a => {
    a.addEventListener("click", () => {
      header.classList.remove("open");
      burger?.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting){
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold:0.15 });

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll(".js-order").forEach(btn => {
    btn.addEventListener("click", handleOrder);
  });

  document.getElementById("reserve-form")?.addEventListener("submit", handleReserve);

  initUI();
});
