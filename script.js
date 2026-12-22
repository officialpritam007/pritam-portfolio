/* Pritam Portfolio — interactions
   Project data, filtering, search, viewer, reviews, contact. */

"use strict";

const IMG = (id) =>
  "https://images.unsplash.com/photo-" + id + "?w=900&q=80&auto=format&fit=crop";

const PROJECTS = [
  /* ---- Flagship and client work ---- */
  { title: "Kaya Kalp — The Royal Spa", cat: "web", catLabel: "Website · Live",
    desc: "Premium luxury spa website for the ITC Royal Bengal authorised spa in Kolkata. Signature rituals, packages, gallery and a working reservation flow with treatment, date, time slot and guest selection.",
    tags: ["Luxury design", "Booking flow", "Live on Netlify"],
    img: IMG("1544161515-4ab6ce6db874"), live: true,
    link: "https://verdant-halva-7d9f59.netlify.app" },
  { title: "Liquid Chat", cat: "app", catLabel: "Android App",
    desc: "Kotlin Android messaging app with a glass interface inspired by modern iOS design. Real-time messaging on Supabase, voice and video calling, stories, and swipeable reorderable tabs.",
    tags: ["Kotlin", "Supabase", "Voice and video calls"],
    img: IMG("1512941937669-90a1b58e7e9c") },
  { title: "Liquid Chat for iOS", cat: "app", catLabel: "iOS App",
    desc: "SwiftUI companion app for Liquid Chat with Supabase authentication, messaging and call structure, built and packaged through continuous integration without a Mac.",
    tags: ["SwiftUI", "Supabase", "CI builds"],
    img: IMG("1510557880182-3d4d3cba35a5") },
  { title: "Cartoon Hub", cat: "app", catLabel: "Animated Channel",
    desc: "Bengali village-comedy animated shorts published daily on YouTube, Facebook and Instagram. Original characters that truly move, Bengali dialogue, subtitles and a three-episode story system.",
    tags: ["Animation", "YouTube", "Instagram", "Facebook"],
    img: IMG("1626814026160-2237a95fc5a0"),
    link: "https://www.youtube.com/@officialpritam.07" },
  { title: "Baribaba Promo Film", cat: "video", catLabel: "Client Video",
    desc: "Professional 40-second vertical promo film for a property platform covering rent, buy and PG, direct owners, free listing and zero brokerage, with Hindi voiceover and motion graphics.",
    tags: ["Client work", "Motion design", "Hindi voiceover"],
    img: IMG("1560518883-ce09059eeffa") },
  { title: "Spy Files Hindi", cat: "video", catLabel: "YouTube Series",
    desc: "Long-form Hindi narrated spy-story series with original dramatised stories, cinematic narration, background music and locked thumbnail design for every episode.",
    tags: ["Narration", "Storytelling", "Hindi"],
    img: IMG("1550751827-4bd374c3f58b") },
  { title: "Garib Ladka Aur Jadui Jungle", cat: "video", catLabel: "3D Animated Film",
    desc: "Hindi 3D animated fantasy film about Aarav, a magical fox and a stolen life-gem. Consistent character design, cinematic lighting and a complete twelve-scene story built in parts.",
    tags: ["3D animation", "Hindi film", "Character design"],
    img: IMG("1441974231531-c6227db76b6e") },
  { title: "Lyrics Reels", cat: "video", catLabel: "Instagram Series",
    desc: "Daily romantic lyrics reels with a locked burgundy visual world, the same couple in every frame, and line-by-line lyrics synced to the song in empty space above the characters.",
    tags: ["Reels", "Lyrics sync", "Series design"],
    img: IMG("1493225457124-a3eb161ffa5f") },
  { title: "Aarohi Weddings — Guest Photo Finder", cat: "web", catLabel: "Website",
    desc: "Wedding guest photo-finder experience where guests find their own photos from the celebration, wrapped in an elegant editorial wedding design.",
    tags: ["Wedding", "Photo experience", "Editorial"],
    img: IMG("1465495976277-4387d4b0b4c6") },
  { title: "Rose of 117 Languages", cat: "web", catLabel: "Interactive Animation",
    desc: "Interactive text animation that zooms out from the words I love you into a rose formed from the phrase in 117 languages, with a one-click runnable preview.",
    tags: ["Animation", "Interactive", "Typography"],
    img: IMG("1518895949257-7621c3c786d7") },

  /* ---- Daily luxury website projects ---- */
  { title: "Sora Ceramics Collection", cat: "web", catLabel: "Website",
    desc: "Editorial e-commerce experience for a handmade ceramics studio with photographic product cards, collection filtering and a working bag.",
    tags: ["E-commerce", "Editorial", "Bag"],
    img: IMG("1493106641515-6b5631de4bb9") },
  { title: "Framehouse Launch Films", cat: "web", catLabel: "Website",
    desc: "Cinematic studio site for a launch-film production house with bold typography, showreel sections and enquiry flow.",
    tags: ["Studio", "Cinematic", "Showreel"],
    img: IMG("1485846234645-a62644f84728") },
  { title: "Malar Dental Studio", cat: "web", catLabel: "Website",
    desc: "Calm premium website for a dental studio with treatments, pricing, doctor profiles and appointment booking.",
    tags: ["Healthcare", "Booking", "Pricing"],
    img: IMG("1588776814546-1ffcf47267a5") },
  { title: "Northloop Agent Audit", cat: "web", catLabel: "Website",
    desc: "Sharp B2B product site for an AI agent auditing platform with feature breakdowns, metrics and a demo request flow.",
    tags: ["SaaS", "B2B", "Product"],
    img: IMG("1677442136019-21780ecad995") },
  { title: "Velora Skin Lab", cat: "web", catLabel: "Website",
    desc: "Soft luxury skincare storefront with ritual-based product stories, shade and size selection and a working bag.",
    tags: ["Beauty", "E-commerce", "Bag"],
    img: IMG("1620916566398-39f1143ab7be") },
  { title: "PulseFit Coach Platform", cat: "web", catLabel: "Website",
    desc: "Energetic coaching platform site with programmes, coach profiles, pricing tiers and a plan builder.",
    tags: ["Fitness", "Pricing", "Planner"],
    img: IMG("1571019613454-1cb2f99b2d8b") },
  { title: "Nestora Smart Homes", cat: "web", catLabel: "Website",
    desc: "Warm technology site for smart-home living with room-by-room scenes, device cards and a home configurator.",
    tags: ["Smart home", "Configurator"],
    img: IMG("1558002038-1055907df827") },
  { title: "TableCraft Restaurant OS", cat: "web", catLabel: "Website",
    desc: "Restaurant operations platform site with menu engineering, table management stories and a live pricing calculator.",
    tags: ["Restaurant tech", "Calculator"],
    img: IMG("1414235077428-338989a2e8c0") },
  { title: "Lumen Legal Intake", cat: "web", catLabel: "Website",
    desc: "Trust-first legal intake website with practice areas, consultation booking and a guided enquiry form.",
    tags: ["Legal", "Intake form"],
    img: IMG("1589829545856-d10d557cf95f") },
  { title: "OrbitDesk Remote Work", cat: "web", catLabel: "Website",
    desc: "Bright remote-work platform site with team stories, feature tours and seat-based pricing.",
    tags: ["Remote work", "SaaS"],
    img: IMG("1522071820081-009f0129c71c") },
  { title: "Keshara Hand-Woven Silk", cat: "web", catLabel: "Website",
    desc: "Luxury hand-woven silk saree storefront with curtain-reveal hero, pointed-arch cards, try-the-look hotspots and an animated price configurator.",
    tags: ["Luxury", "Saree", "Configurator"],
    img: IMG("1610030469983-98e550d6193c") },
  { title: "Lumara Hotels", cat: "web", catLabel: "Website",
    desc: "Five-star hotel collection site with suite stories, concierge planner, live totals and reservation bag.",
    tags: ["Hospitality", "Planner", "Bag"],
    img: IMG("1566073771259-6a8506099945") },
  { title: "Meridian Timepieces", cat: "web", catLabel: "Website",
    desc: "Precision watchmaking site with macro photography, movement stories and a strap configurator.",
    tags: ["Watches", "Luxury", "Configurator"],
    img: IMG("1523170335258-f5ed11844a49") },
  { title: "Noir Atelier Parfum", cat: "web", catLabel: "Website",
    desc: "Dark editorial fragrance house site with note pyramids, collection filtering and a scent finder.",
    tags: ["Fragrance", "Editorial"],
    img: IMG("1541643600914-78b084683601") },
  { title: "Atelier Form Furniture", cat: "web", catLabel: "Website",
    desc: "Sculptural furniture studio site with room scenes, material selection and made-to-order pricing.",
    tags: ["Furniture", "Materials"],
    img: IMG("1555041469-a586c61ea9bc") },
  { title: "Haven and Co Residences", cat: "web", catLabel: "Website",
    desc: "Private residences site with architectural photography, floor-plan stories and viewing requests.",
    tags: ["Real estate", "Architecture"],
    img: IMG("1600596542815-ffad4c1539a9") },
  { title: "Azura Yacht Charter", cat: "web", catLabel: "Website",
    desc: "Mediterranean yacht charter site with fleet cards, itinerary planner and seasonal pricing.",
    tags: ["Yachts", "Planner"],
    img: IMG("1544551763-46a013bb70d5") },
  { title: "Celeste Fine Jewellery", cat: "web", catLabel: "Website",
    desc: "Fine jewellery maison site with macro gemstone photography, collection stories and appointment booking.",
    tags: ["Jewellery", "Luxury"],
    img: IMG("1515562141207-7a88fb7ce338") },
  { title: "Voltedge Electric Bikes", cat: "web", catLabel: "Website",
    desc: "Electric bike launch site with range stories, model comparison and a build-your-bike configurator.",
    tags: ["E-bikes", "Configurator"],
    img: IMG("1485965120184-e220f721d03e") },
  { title: "Everafter Wedding Estates", cat: "web", catLabel: "Website",
    desc: "Romantic wedding estate site with venue galleries, date enquiry and celebration packages.",
    tags: ["Weddings", "Venues"],
    img: IMG("1519741497674-611481863552") },
  { title: "Kafa Coffee Roasters", cat: "web", catLabel: "Website",
    desc: "Speciality coffee roastery storefront with origin stories, subscription builder and tasting notes.",
    tags: ["Coffee", "Subscription"],
    img: IMG("1495474472287-4d71bcdd2085") },
  { title: "Nocturne Motors", cat: "web", catLabel: "Website",
    desc: "Luxury electric grand tourer site with night-drive photography, model configurator and reservation flow.",
    tags: ["Automotive", "Electric", "Configurator"],
    img: IMG("1503376780353-7e6692767b70") },
  { title: "Veloce Sneaker Atelier", cat: "web", catLabel: "Website",
    desc: "Limited sneaker atelier drop site with colourway selection, size guide and a fast bag.",
    tags: ["Sneakers", "E-commerce"],
    img: IMG("1542291026-7eec264c27ff") },
  { title: "Maison Olive Dining", cat: "web", catLabel: "Website",
    desc: "Fine-dining tasting-menu site with seasonal menus, chef stories and table reservations.",
    tags: ["Fine dining", "Reservations"],
    img: IMG("1476224203421-9ac39bcb3327") },
  { title: "Savara Safari Lodges", cat: "web", catLabel: "Website",
    desc: "Safari lodge collection site with wildlife photography, journey planner and lodge comparison.",
    tags: ["Travel", "Planner"],
    img: IMG("1516426122078-c23e76319801") },
  { title: "Clos Verde Wine Estate", cat: "web", catLabel: "Website",
    desc: "Vineyard estate site with vintage stories, cellar club membership and tasting bookings.",
    tags: ["Wine", "Membership"],
    img: IMG("1506377247377-2a5b3b417ebb") },
  { title: "Therma Spa Retreat", cat: "web", catLabel: "Website",
    desc: "Thermal spa retreat site with ritual menus, suite stories and a stay planner with live totals.",
    tags: ["Spa", "Wellness", "Planner"],
    img: IMG("1540555700478-4be289fbecef") },
  { title: "Auralis Hi-Fi Audio", cat: "web", catLabel: "Website",
    desc: "High-fidelity audio brand site with product engineering stories, listening-room scenes and a system builder.",
    tags: ["Audio", "Product"],
    img: IMG("1545454675-3531b543be5d") },
  { title: "Studio Marne Interiors", cat: "web", catLabel: "Website",
    desc: "Interior design studio portfolio with project galleries, service tiers and consultation booking.",
    tags: ["Interiors", "Portfolio"],
    img: IMG("1616486338812-3dadae4b4ace") },
  { title: "Valise Leather Goods", cat: "web", catLabel: "Website",
    desc: "Heritage leather goods storefront with craft stories, monogram options and a working bag.",
    tags: ["Leather", "E-commerce"],
    img: IMG("1548036328-c9fa89d128fa") },
  { title: "Lumiere Eyewear", cat: "web", catLabel: "Website",
    desc: "Eyewear atelier site with frame stories, lens options and a try-at-home booking flow.",
    tags: ["Eyewear", "Booking"],
    img: IMG("1572635196237-14b3f281503f") },
];

/* ---------- Helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const EMAIL = "officialpritam07@gmail.com";

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

async function copyText(text, doneMessage) {
  try {
    await navigator.clipboard.writeText(text);
    toast(doneMessage);
    return true;
  } catch (err) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    area.remove();
    toast(ok ? doneMessage : "Copy failed. Please select and copy manually.");
    return ok;
  }
}

/* ---------- Project grid ---------- */
const grid = $("#projectGrid");
const workCount = $("#workCount");
const workEmpty = $("#workEmpty");
let activeFilter = "all";
let searchTerm = "";
let visibleProjects = [];

function cardHTML(project, index) {
  const num = String(PROJECTS.indexOf(project) + 1).padStart(2, "0");
  return (
    '<button class="card" data-index="' + PROJECTS.indexOf(project) + '" aria-label="Open project: ' + project.title + '">' +
      '<span class="card-media">' +
        '<img src="' + project.img + '" alt="' + project.title + '" loading="lazy" decoding="async">' +
        '<span class="card-num">' + num + " / " + PROJECTS.length + "</span>" +
        (project.live ? '<span class="card-live">Live</span>' : "") +
      "</span>" +
      '<span class="card-body" style="display:block">' +
        '<span class="card-cat">' + project.catLabel + "</span>" +
        '<span class="card-title" style="display:block">' + project.title + "</span>" +
        '<span class="card-desc">' + project.desc + "</span>" +
        '<span class="card-open">Open project ' +
          '<svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span>' +
      "</span>" +
    "</button>"
  );
}

function renderProjects() {
  visibleProjects = PROJECTS.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.cat === activeFilter;
    const haystack = (p.title + " " + p.catLabel + " " + p.tags.join(" ")).toLowerCase();
    return matchesFilter && haystack.includes(searchTerm);
  });
  grid.innerHTML = visibleProjects.map(cardHTML).join("");
  workEmpty.hidden = visibleProjects.length > 0;
  workCount.textContent =
    "Showing " + visibleProjects.length + " of " + PROJECTS.length + " projects";
  $$(".card", grid).forEach((card) => {
    card.addEventListener("click", () => openViewer(Number(card.dataset.index)));
  });
}

function setCounts() {
  $("#countAll").textContent = PROJECTS.length;
  $("#countWeb").textContent = PROJECTS.filter((p) => p.cat === "web").length;
  $("#countApp").textContent = PROJECTS.filter((p) => p.cat === "app").length;
  $("#countVideo").textContent = PROJECTS.filter((p) => p.cat === "video").length;
}

$$(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

$("#projectSearch").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProjects();
});

/* ---------- Viewer ---------- */
const viewer = $("#viewer");
let currentIndex = 0;
let lastFocused = null;

function fillViewer(index) {
  currentIndex = (index + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[currentIndex];
  const img = $("#viewerImg");
  img.src = p.img;
  img.alt = p.title;
  $("#viewerIndex").textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " + PROJECTS.length;
  $("#viewerCat").textContent = p.catLabel;
  $("#viewerTitle").textContent = p.title;
  $("#viewerDesc").textContent = p.desc;
  $("#viewerTags").innerHTML = p.tags.map((t) => "<li>" + t + "</li>").join("");
  const link = $("#viewerLink");
  if (p.link) {
    link.href = p.link;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
}

function openViewer(index) {
  lastFocused = document.activeElement;
  fillViewer(index);
  viewer.hidden = false;
  document.body.classList.add("locked");
  $("#viewerClose").focus();
}

function closeViewer() {
  viewer.hidden = true;
  document.body.classList.remove("locked");
  if (lastFocused) lastFocused.focus();
}

$("#viewerClose").addEventListener("click", closeViewer);
$("#viewerBackdrop").addEventListener("click", closeViewer);
$("#viewerPrev").addEventListener("click", () => fillViewer(currentIndex - 1));
$("#viewerNext").addEventListener("click", () => fillViewer(currentIndex + 1));
$("#viewerWant").addEventListener("click", () => {
  const p = PROJECTS[currentIndex];
  closeViewer();
  $("#contactMessage").value =
    "Hi Pritam, I saw your project " + p.title + " and I want something like this for my business.";
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  toast("Project added to your message");
});

document.addEventListener("keydown", (event) => {
  if (viewer.hidden) return;
  if (event.key === "Escape") closeViewer();
  if (event.key === "ArrowRight") fillViewer(currentIndex + 1);
  if (event.key === "ArrowLeft") fillViewer(currentIndex - 1);
});

/* Swipe inside viewer */
let touchStartX = null;
viewer.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
viewer.addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 56) fillViewer(currentIndex + (dx < 0 ? 1 : -1));
  touchStartX = null;
}, { passive: true });

/* ---------- Hero role rotator ---------- */
const roles = ["web designer", "frontend developer", "app developer", "photographer", "videographer", "video editor", "cartoon creator"];
let roleIndex = 0;
setInterval(() => {
  const el = $("#roleWord");
  el.classList.add("swap");
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    el.textContent = roles[roleIndex];
    el.classList.remove("swap");
  }, 360);
}, 2600);

/* ---------- Counters ---------- */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 1200;
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      $$("[data-count]", entry.target).forEach(animateCount);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Scroll progress ---------- */
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $("#scrollProgress").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}, { passive: true });

/* ---------- Marquee duplicate for seamless loop ---------- */
const track = $("#marqueeTrack");
track.innerHTML += track.innerHTML;

/* ---------- Services booking ---------- */
$$(".service-book").forEach((btn) => {
  btn.addEventListener("click", () => {
    const select = $("#contactService");
    Array.from(select.options).forEach((opt) => {
      if (opt.text === btn.dataset.service) select.value = opt.value || opt.text;
    });
    select.value = btn.dataset.service;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    toast(btn.dataset.service + " selected");
  });
});

/* ---------- Reviews ---------- */
let rating = 0;
const ratingWords = ["Tap to rate", "Poor", "Average", "Good", "Very good", "Excellent"];
function paintStars(value) {
  $$(".star").forEach((star) => {
    star.classList.toggle("lit", Number(star.dataset.value) <= value);
  });
  $("#starLabel").textContent = ratingWords[value];
}
$$(".star").forEach((star) => {
  star.addEventListener("click", () => {
    rating = Number(star.dataset.value);
    paintStars(rating);
  });
  star.addEventListener("mouseenter", () => paintStars(Number(star.dataset.value)));
  star.addEventListener("mouseleave", () => paintStars(rating));
});

function reviewText() {
  const name = $("#reviewName").value.trim();
  const project = $("#reviewProject").value.trim();
  const text = $("#reviewText").value.trim();
  return (
    "Review for Pritam\n" +
    "Rating: " + (rating ? rating + " / 5 stars" : "Not rated") + "\n" +
    "Name: " + name + "\n" +
    (project ? "Project or service: " + project + "\n" : "") +
    "Review: " + text
  );
}

$("#reviewForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!rating) {
    $("#reviewNote").textContent = "Please tap the stars to add your rating first.";
    return;
  }
  const subject = encodeURIComponent("Portfolio review from " + $("#reviewName").value.trim());
  const body = encodeURIComponent(reviewText());
  window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  $("#reviewNote").textContent = "Your email app is opening with the review ready to send. Thank you.";
});

$("#reviewCopy").addEventListener("click", () => {
  if (!$("#reviewName").value.trim() || !$("#reviewText").value.trim()) {
    $("#reviewNote").textContent = "Write your name and review first, then copy.";
    return;
  }
  copyText(reviewText(), "Review copied");
});

/* ---------- Contact ---------- */
function contactText() {
  return (
    "New project enquiry\n" +
    "Name: " + $("#contactName").value.trim() + "\n" +
    "Service: " + $("#contactService").value + "\n" +
    "Details: " + $("#contactMessage").value.trim()
  );
}

$("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const subject = encodeURIComponent(
    "Project enquiry — " + $("#contactService").value + " — " + $("#contactName").value.trim()
  );
  const body = encodeURIComponent(contactText());
  window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  $("#contactNote").textContent = "Your email app is opening with the message ready to send.";
});

$("#contactCopy").addEventListener("click", () => {
  if (!$("#contactName").value.trim() || !$("#contactMessage").value.trim()) {
    $("#contactNote").textContent = "Write your name and project details first, then copy.";
    return;
  }
  copyText(contactText(), "Message copied");
});

/* ---------- Init ---------- */
$("#year").textContent = new Date().getFullYear();
setCounts();
renderProjects();
