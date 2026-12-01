(function () {
  function c() {
    var b = a.contentDocument || (a.contentWindow && a.contentWindow.document);
    if (b) {
      var d = b.createElement("script");
      d.innerHTML =
        "window.__CF$cv$params={r:'a62870c8cb48842a',t:'MTc5NjAyNjkwNw=='};var l=window.parent.location,o;try{o=new URL(l.origin).origin}catch(e){try{o=new URL(new URL(l.href).origin).origin}catch(e){o=''}}var u='/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=a62870c8cb48842a',a=document.createElement('script');a.src=o?new URL(u,o).href:u;document.getElementsByTagName('head')[0].appendChild(a);";
      b.getElementsByTagName("head")[0].appendChild(d);
    }
  }
  if (document.body) {
    var a = document.createElement("iframe");
    a.height = 1;
    a.width = 1;
    a.style.position = "absolute";
    a.style.top = 0;
    a.style.left = 0;
    a.style.border = "none";
    a.style.visibility = "hidden";
    document.body.appendChild(a);
    if ("loading" !== document.readyState) c();
    else if (window.addEventListener)
      document.addEventListener("DOMContentLoaded", c);
    else {
      var e = document.onreadystatechange || function () {};
      document.onreadystatechange = function (b) {
        e(b);
        "loading" !== document.readyState &&
          ((document.onreadystatechange = e), c());
      };
    }
  }
})();

/* ═══════════════════════════════════════════════════════════════
           KONFIGURASI KENANGAN — EDIT TEKS DAN URL FOTO DI SINI
           Isi image dengan URL foto, misalnya: "https://.../foto.jpg".
           Kosongkan image untuk mempertahankan placeholder. Tanggal dan
           cerita di bawah hanyalah contoh; ubah sesuka hati.
           ═══════════════════════════════════════════════════════════════ */
const memoryPages = [
  // Ganti image dengan URL foto kenangan; biarkan kosong untuk slot foto.
  {
    image: "",
    date: "12 Nov 2024",
    title: "The day we met",
    story:
      "Katanya cuma ketemu biasa. Eh, kok sekarang jadi manusia favoritku? Kamu datang dengan gaya cool, aku datang dengan seribu cerita. Semesta ternyata suka komedi romantis juga.",
    comment: "Dia sok cool, tapi senyumnya ketahuan. Bukti aman di sini.",
    caption: "Where it all began",
  },
  {
    image: "",
    date: "24 Des 2024",
    title: "A little adventure",
    story:
      "Petualangan kita: kamu tenang, aku heboh, lalu kita sama-sama bingung mau makan apa. Aneh ya, bahkan tersesat pun rasanya menyenangkan kalau partner-nya kamu.",
    comment: "Status misi: berhasil. Keputusan makan: masih loading.",
    caption: "Our kind of adventure",
  },
  {
    image: "",
    date: "14 Feb 2025",
    title: "The little things",
    story:
      "Aku suka semua hal kecil tentang kamu: senyummu, perhatian diam-diammu, dan wajah sok tidak terkesan waktu aku bertingkah lucu. Tenang, aku tahu kamu sayang. Aku punya bukti.",
    comment: "Cool di luar, marshmallow di dalam. Jangan bilang-bilang.",
    caption: "The everyday magic",
  },
  {
    image: "",
    date: "18 Agu 2025",
    title: "Still choosing you",
    story:
      "Di hari yang seru maupun yang bikin ingin rebahan, aku tetap pilih kamu. Berkali-kali. Walaupun kadang kamu cuma jawab “iya” untuk ceritaku sepanjang satu season drama.",
    comment: "Dia dengar kok. Mungkin. Tapi pelukannya top tier.",
    caption: "You, me and everything",
  },
  {
    image: "",
    date: "Hari ini dan selalu",
    title: "To my favorite human",
    story:
      "Selamat ulang tahun, sayangku yang paling cool. Semoga semua hal baik menemukan kamu, mimpimu satu-satu jadi nyata, dan kebahagiaanmu selalu punya alamat pulang. Terima kasih sudah jadi tempat favoritku. Aku sayang kamu, bahkan saat kamu pura-pura tidak gemas padaku.",
    comment: "Tiup lilinnya, peluk orangnya, bagi kuenya. Prioritas.",
    caption: "A note just for you",
  },
];
const surpriseImage = "/assets/surprise-image.png";
// Audio resmi berupa cuplikan Apple Music, bukan lagu penuh / open source.
// Ganti dengan URL atau path file audio yang kamu punya hak pakai jika ingin versi penuh.
const musicUrl =
  //   "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7c/bb/d8/7cbbd80c-29a1-6142-d0f3-de33e8569a0e/mzaf_12978360432335063808.plus.aac.p.m4a";
  "/assets/music.mp3";
const musicTargetVolume = 0.65;
/* ═══════════════════════════════════════════════════════════════ */
const $ = (s) => document.querySelector(s);
const book = $("#book"),
  bookWrap = $("#bookWrap"),
  bookViewport = $("#bookViewport"),
  bookSizer = $("#bookSizer"),
  lens = $("#lens"),
  lensView = $("#lensView");
let index = 0,
  mobileSide = "photo",
  zoom = 1,
  changing = false,
  lensOn = false,
  lensX = 0,
  lensY = 0;
let flip = null,
  flipFrame = 0,
  pageDrag = null,
  animeLib = null;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = () => matchMedia("(max-width:700px)").matches;
const escapeHTML = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const photoIcon =
  '<svg viewBox="0 0 80 66" fill="none" aria-hidden="true"><rect x="3" y="3" width="74" height="60" stroke="currentColor"/><circle cx="55" cy="20" r="6" stroke="currentColor"/><path d="M4 54 25 32l13 14 9-10 29 23" stroke="currentColor"/></svg>';
function render() {
  const p = memoryPages[index];
  const n = String(index + 1).padStart(2, "0");
  const top = `<div class="page-top"><span>The Lovepool Files</span><span>Volume ${n}</span></div>`;
  const bottom = `<div class="page-bottom"><span>Our little story</span><b>${n} / 05</b></div>`;
  let left;
  if (index < 4) {
    left = `<div class="page left">${top}<div class="photo-area"><div class="photo-frame"><div class="photo-placeholder">${photoIcon}<strong>Foto</strong></div></div></div><div class="photo-caption"><span>${escapeHTML(p.caption)}</span><span>Memories ${n}</span></div></div>`;
  } else {
    left = `<div class="page left closing-left">${top}<div class="closing-art"><p>You’re the cool one.<br>I’m the fun one.</p><small>Forever yours</small></div>${bottom}</div>`;
  }
  book.innerHTML =
    left +
    `<div class="page right story">${top}<div class="story-inner"><div class="date">${escapeHTML(p.date)}</div><h3>${escapeHTML(p.title)}</h3><div class="story-copy"><p>${escapeHTML(p.story)}</p></div><div class="divider"></div>${index === 4 ? '<button class="celebrate" id="celebrate">Rayakan ulang tahun</button>' : ""}</div><div class="comic-note">${escapeHTML(p.comment)}</div>${bottom}</div>`;
  if (index < 4 && p.image.trim()) {
    const img = document.createElement("img");
    img.alt = `Foto pasangan, kenangan ${index + 1}`;
    img.src = p.image.trim();
    img.onerror = () => img.remove();
    $(".photo-frame").prepend(img);
    const placeholder = $(".photo-placeholder");
    img.onload = () => {
      if (placeholder) placeholder.style.display = "none";
    };
  }
  book.className = `book mobile-${mobileSide}`;
  document.querySelectorAll(".chapter-nav button").forEach((b, i) => {
    b.classList.toggle("active", i === index);
    if (i === index) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  if (mobile()) {
    const rail = $(".chapter-nav"),
      active = rail.querySelector(".active");
    if (active)
      rail.scrollTo({
        left: Math.max(
          0,
          active.offsetLeft -
            rail.offsetLeft -
            (rail.clientWidth - active.offsetWidth) / 2,
        ),
        behavior: reduced ? "auto" : "smooth",
      });
  }
  document
    .querySelectorAll(".mobile-tabs button")
    .forEach((b) =>
      b.classList.toggle("active", b.dataset.side === mobileSide),
    );
  $("#pageNumber").textContent = n;
  $("#sideIndicator").textContent = mobile()
    ? ` · ${mobileSide === "photo" ? (index === 4 ? "Pembuka" : "Foto") : "Cerita"}`
    : "";
  $("#prev").disabled = false;
  $("#next").disabled = false;
  if ($("#celebrate")) $("#celebrate").addEventListener("click", celebrate);
  if (lensOn) updateLens();
}

const STRIP_COUNT = 18,
  CURL_BETA = 0.6;
function change(direction) {
  if (changing) return;
  let ni = index,
    side = mobileSide;
  if (mobile()) {
    if (direction > 0) {
      if (side === "photo") side = "story";
      else {
        ni = (index + 1) % 5;
        side = "photo";
      }
    } else {
      if (side === "story") side = "photo";
      else {
        ni = (index + 4) % 5;
        side = "story";
      }
    }
  } else ni = (index + direction + 5) % 5;
  turnTo(ni, side, direction);
}
function cleanClone(element) {
  const copy = element.cloneNode(true);
  element.querySelectorAll(".page").forEach((page, i) => {
    const target = copy.querySelectorAll(".page")[i];
    if (target) target.scrollTop = page.scrollTop;
  });
  copy.removeAttribute("id");
  copy.removeAttribute("aria-live");
  copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  copy.setAttribute("aria-hidden", "true");
  return copy;
}
function beginCurl(nextIndex, nextSide, direction) {
  if (changing) return false;
  changing = true;
  const scrollPositions = Array.from(
    book.querySelectorAll(".page"),
    (p) => p.scrollTop,
  );
  if (lensOn) lens.style.visibility = "hidden";
  if (mobile() || reduced) {
    flip = {
      nextIndex,
      nextSide,
      direction,
      t: 0,
      mobile: true,
      scrollPositions,
    };
    return true;
  }
  const w = book.offsetWidth,
    h = book.offsetHeight,
    fromIndex = index,
    fromSide = mobileSide,
    from = cleanClone(book);
  index = nextIndex;
  mobileSide = nextSide;
  render();
  const to = cleanClone(book);
  index = fromIndex;
  mobileSide = fromSide;
  render();
  const left = (direction > 0 ? from : to)
      .querySelector(".page.left")
      .cloneNode(true),
    right = (direction > 0 ? to : from)
      .querySelector(".page.right")
      .cloneNode(true);
  book.innerHTML = "";
  book.className = "book flipping";
  book.style.height = h + "px";
  const lh = document.createElement("div"),
    rh = document.createElement("div");
  lh.className = "curl-half left";
  rh.className = "curl-half right";
  lh.append(left);
  rh.append(right);
  book.append(lh, rh);
  if (direction > 0) left.scrollTop = scrollPositions[0] || 0;
  else right.scrollTop = scrollPositions[1] || 0;
  const leaf = document.createElement("div");
  leaf.className = "curl-leaf " + (direction > 0 ? "next" : "prev");
  leaf.style.width = w / 2 + "px";
  let host = leaf;
  const strips = [],
    snapshots = [];
  let sw = w / 2 / STRIP_COUNT;
  for (let i = 0; i < STRIP_COUNT; i++) {
    const strip = document.createElement("div");
    strip.className = "curl-strip";
    strip.style.width = sw + "px";
    for (const back of [false, true]) {
      const face = document.createElement("div");
      face.className = "curl-face " + (back ? "back" : "front");
      const snap = cleanClone(back ? to : from);
      snap.classList.add("curl-snapshot");
      snap.style.width = w + "px";
      snap.style.height = h + "px";
      snap.style.minHeight = h + "px";
      const a = -w / 2 - i * sw,
        b = (i + 1) * sw - w / 2;
      snap.style.left =
        (direction > 0 ? (!back ? a : b) : !back ? b : a) + "px";
      const light = document.createElement("span");
      light.className = "curl-light";
      face.append(snap, light);
      strip.append(face);
      snapshots.push({ snap, scroll: back ? [0, 0] : scrollPositions });
    }
    host.append(strip);
    host = strip;
    strips.push(strip);
  }
  bookWrap.append(leaf);
  snapshots.forEach(({ snap, scroll }) =>
    snap
      .querySelectorAll(".page")
      .forEach((page, i) => (page.scrollTop = scroll[i] || 0)),
  );
  flip = {
    nextIndex,
    nextSide,
    direction,
    t: 0,
    mobile: false,
    leaf,
    strips,
    scrollPositions,
  };
  updateCurl(0);
  return true;
}
function updateCurl(t) {
  if (!flip) return;
  flip.t = Math.max(0, Math.min(1, t));
  if (flip.mobile) {
    book.style.transform = `perspective(1200px) rotateY(${(-flip.direction * 24 * Math.sin(Math.PI * flip.t)).toFixed(2)}deg)`;
    book.style.filter = `brightness(${(1 - 0.22 * Math.sin(Math.PI * flip.t)).toFixed(3)})`;
    return;
  }
  const th = Math.PI * flip.t,
    beta = CURL_BETA * Math.sin(Math.PI * flip.t),
    tt = th + beta,
    td = (2 * beta) / STRIP_COUNT,
    dir = flip.direction;
  flip.leaf.style.transform = `rotateY(${((-dir * tt * 180) / Math.PI).toFixed(2)}deg)`;
  flip.strips.forEach((strip, i) => {
    if (i)
      strip.style.transform = `rotateY(${((dir * td * 180) / Math.PI).toFixed(3)}deg)`;
    const l1 = Math.abs(Math.cos(tt - i * td)),
      l2 = Math.abs(Math.cos(tt - (i + 1) * td));
    strip.style.setProperty("--a1", ((1 - l1) * 0.6).toFixed(3));
    strip.style.setProperty("--a2", ((1 - l2) * 0.6).toFixed(3));
  });
}
function finishCurl(commit) {
  if (!flip) return;
  if (flipFrame) cancelAnimationFrame(flipFrame);
  flipFrame = 0;
  const f = flip;
  if (f.leaf) f.leaf.remove();
  book.style.height = "";
  book.style.transform = "";
  book.style.filter = "";
  if (commit) {
    index = f.nextIndex;
    mobileSide = f.nextSide;
  }
  flip = null;
  changing = false;
  render();
  if (!commit)
    book
      .querySelectorAll(".page")
      .forEach((page, i) => (page.scrollTop = f.scrollPositions[i] || 0));
  if (lensOn) positionLens(lensX, lensY);
  if (commit) animatePageContent();
}

function animatePageContent() {
  if (reduced) return;
  const visiblePage = mobile()
    ? book.querySelector(mobileSide === "photo" ? ".page.left" : ".page.right")
    : book;
  if (!visiblePage) return;
  const items = Array.from(
    visiblePage.querySelectorAll(
      ".page-top,.photo-area,.photo-caption,.story-inner,.comic-note,.closing-art,.page-bottom",
    ),
  );
  if (animeLib)
    animeLib({
      targets: items,
      opacity: [0, 1],
      translateY: [8, 0],
      delay: animeLib.stagger(45),
      duration: 420,
      easing: "easeOutCubic",
    });
  else
    items.forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 380, delay: i * 35, easing: "ease-out" },
      ),
    );
}
function settleCurl(commit) {
  if (!flip) return;
  if (reduced) {
    finishCurl(commit);
    return;
  }
  const target = commit ? 1 : 0;
  let v = 0,
    last = performance.now(),
    start = last;
  function tick(now) {
    if (!flip) return;
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    v += (-170 * (flip.t - target) - 26 * v) * dt;
    updateCurl(flip.t + v * dt);
    if (Math.abs(flip.t - target) < 0.002 || now - start > 1600) {
      finishCurl(commit);
      return;
    }
    flipFrame = requestAnimationFrame(tick);
  }
  flipFrame = requestAnimationFrame(tick);
}
function turnTo(nextIndex, nextSide, direction) {
  if (beginCurl(nextIndex, nextSide, direction)) settleCurl(true);
}
$("#prev").addEventListener("click", () => change(-1));
$("#next").addEventListener("click", () => change(1));
document.querySelectorAll(".chapter-nav button").forEach((b) =>
  b.addEventListener("click", () => {
    let i = Number(b.dataset.index);
    if (i !== index || (mobile() && mobileSide !== "photo"))
      turnTo(i, "photo", i >= index ? 1 : -1);
  }),
);
document.querySelectorAll(".mobile-tabs button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.side !== mobileSide)
      turnTo(index, b.dataset.side, b.dataset.side === "story" ? 1 : -1);
  }),
);

let pendingSwipe = null;
book.addEventListener("pointerdown", (e) => {
  if (
    e.button !== 0 ||
    !e.isPrimary ||
    changing ||
    lensOn ||
    e.target.closest("button,a,input,textarea")
  )
    return;
  const r = book.getBoundingClientRect();
  pendingSwipe = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    w: r.width,
    edge: (e.clientX - r.left) / r.width,
  };
});
book.addEventListener("pointermove", (e) => {
  if (pageDrag && flip) {
    const d = pageDrag,
      dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx));
    const t = Math.max(0, Math.min(1, (-d.dir * dx) / (d.w * 0.62)));
    const now = performance.now();
    d.velocity =
      (-d.dir * (e.clientX - d.lastX)) /
      d.w /
      Math.max(0.001, (now - d.lastT) / 1000);
    d.lastX = e.clientX;
    d.lastT = now;
    updateCurl(t);
    return;
  }
  if (!pendingSwipe || pendingSwipe.id !== e.pointerId || zoom > 1) return;
  const dx = e.clientX - pendingSwipe.x,
    dy = e.clientY - pendingSwipe.y;
  if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
    pendingSwipe = null;
    return;
  }
  if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
  const d = pendingSwipe,
    dir = dx < 0 ? 1 : -1;
  pendingSwipe = null;
  let ni = index,
    side = mobileSide;
  if (mobile()) {
    if (dir > 0) {
      if (side === "photo") side = "story";
      else {
        ni = (index + 1) % 5;
        side = "photo";
      }
    } else {
      if (side === "story") side = "photo";
      else {
        ni = (index + 4) % 5;
        side = "story";
      }
    }
  } else ni = (index + dir + 5) % 5;
  if (!beginCurl(ni, side, dir)) return;
  pageDrag = {
    x: d.x,
    y: d.y,
    w: d.w,
    dir,
    moved: Math.abs(dx),
    lastX: e.clientX,
    lastT: performance.now(),
    velocity: 0,
  };
  book.setPointerCapture(e.pointerId);
  updateCurl(Math.max(0, Math.min(1, (-dir * dx) / (d.w * 0.62))));
});
function endPageDrag(e) {
  if (pageDrag) {
    const d = pageDrag;
    pageDrag = null;
    pendingSwipe = null;
    if (flip)
      settleCurl(
        e.type !== "pointercancel" && (flip.t > 0.42 || d.velocity > 1.1),
      );
    return;
  }
  const d = pendingSwipe;
  pendingSwipe = null;
  if (
    d &&
    e.type === "pointerup" &&
    zoom === 1 &&
    Math.abs(e.clientX - d.x) < 6 &&
    Math.abs(e.clientY - d.y) < 6 &&
    (d.edge < 0.12 || d.edge > 0.88)
  )
    change(d.edge > 0.5 ? 1 : -1);
}
book.addEventListener("pointerup", endPageDrag);
book.addEventListener("pointercancel", endPageDrag);
book.addEventListener("dragstart", (e) => e.preventDefault());
document.addEventListener("keydown", (e) => {
  if (
    e.target.closest(
      'input,textarea,select,button,.lens,[contenteditable="true"]',
    ) ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey
  )
    return;
  const r = $("#sketchbook").getBoundingClientRect();
  if (
    r.top < innerHeight * 0.65 &&
    r.bottom > 0 &&
    (e.key === "ArrowLeft" || e.key === "ArrowRight")
  ) {
    e.preventDefault();
    change(e.key === "ArrowRight" ? 1 : -1);
  }
});

function layoutZoom() {
  const width = bookViewport.clientWidth,
    height = bookViewport.clientHeight;
  if (!width || !height) return;
  bookWrap.style.width = width + "px";
  bookWrap.style.setProperty("--zoom", zoom);
  bookSizer.style.width = width * zoom + "px";
  bookSizer.style.height = height * zoom + "px";
  bookViewport.classList.toggle("is-zoomed", zoom > 1);
  $("#zoomRead").textContent = Math.round(zoom * 100) + "%";
  $("#zoomIn").disabled = zoom >= 1.5;
  $("#zoomOut").disabled = zoom <= 1;
  if (lensOn) requestAnimationFrame(() => positionLens(lensX, lensY));
}
function setZoom(z) {
  if (changing && flip) finishCurl(true);
  const old = zoom;
  zoom = Math.min(1.5, Math.max(1, Math.round(z * 100) / 100));
  const cx = (bookViewport.scrollLeft + bookViewport.clientWidth / 2) / old;
  const cy = (bookViewport.scrollTop + bookViewport.clientHeight / 2) / old;
  layoutZoom();
  bookViewport.scrollLeft = cx * zoom - bookViewport.clientWidth / 2;
  bookViewport.scrollTop = cy * zoom - bookViewport.clientHeight / 2;
  if (lensOn) setTimeout(() => positionLens(lensX, lensY), 260);
}
$("#zoomIn").addEventListener("click", () => setZoom(zoom * 1.16));
$("#zoomOut").addEventListener("click", () => setZoom(zoom / 1.16));
$("#bookStage").addEventListener("dblclick", (e) => {
  if (!e.target.closest("button")) setZoom(1);
});
new ResizeObserver(layoutZoom).observe(bookViewport);

function updateLens() {
  if (!lensOn || changing) return;
  const r = book.getBoundingClientRect(),
    size = lens.getBoundingClientRect().width,
    scale = r.width / book.offsetWidth;
  if (!r.width) return;
  lensView.innerHTML = "";
  const clone = cleanClone(book);
  clone.className = `book mobile-${mobileSide} lens-copy`;
  clone.style.width = book.offsetWidth + "px";
  clone.style.height = book.offsetHeight + "px";
  clone.style.minHeight = book.offsetHeight + "px";
  const border = (lens.offsetWidth - lensView.clientWidth) / 2;
  clone.style.transform = `translate(${size / 2 - border - (lensX - r.left) * 1.8}px, ${size / 2 - border - (lensY - r.top) * 1.8}px) scale(${scale * 1.8})`;
  lensView.appendChild(clone);
  book.querySelectorAll(".page").forEach((page, i) => {
    const target = clone.querySelectorAll(".page")[i];
    if (target) target.scrollTop = page.scrollTop;
  });
}
function positionLens(x, y) {
  if (!lensOn) return;
  const r = bookViewport.getBoundingClientRect(),
    radius = lens.offsetWidth / 2;
  const left = Math.max(r.left, 0),
    right = Math.min(r.right, innerWidth),
    top = Math.max(r.top, 0),
    bottom = Math.min(r.bottom, innerHeight);
  if (right - left < radius * 2 || bottom - top < radius * 2) {
    lens.style.visibility = "hidden";
    return;
  }
  lens.style.visibility = "visible";
  lensX = Math.max(
    left + radius,
    Math.min(Math.max(left + radius, right - radius - 48), x),
  );
  lensY = Math.max(
    top + radius,
    Math.min(Math.max(top + radius, bottom - radius - 45), y),
  );
  lens.style.left = lensX - radius + "px";
  lens.style.top = lensY - radius + "px";
  updateLens();
}
$("#lensToggle").addEventListener("click", () => {
  lensOn = !lensOn;
  lens.classList.toggle("visible", lensOn);
  $("#lensToggle").setAttribute("aria-pressed", String(lensOn));
  $("#lensToggle").textContent = `Kaca pembesar: ${lensOn ? "aktif" : "mati"}`;
  $("#lensHint").hidden = !lensOn;
  if (lensOn) {
    const r = bookViewport.getBoundingClientRect();
    positionLens(
      r.right - lens.offsetWidth / 2 - 8,
      r.bottom - lens.offsetHeight / 2 - 8,
    );
  } else {
    lens.style.visibility = "hidden";
    lensView.replaceChildren();
  }
});
let grabOffset = null;
lens.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  e.stopPropagation();
  lens.setPointerCapture(e.pointerId);
  grabOffset = { x: e.clientX - lensX, y: e.clientY - lensY };
  lens.style.cursor = "grabbing";
});
lens.addEventListener("pointermove", (e) => {
  if (grabOffset && lens.hasPointerCapture(e.pointerId))
    positionLens(e.clientX - grabOffset.x, e.clientY - grabOffset.y);
});
function releaseLens(e) {
  grabOffset = null;
  lens.style.cursor = "grab";
  if (lens.hasPointerCapture(e.pointerId))
    lens.releasePointerCapture(e.pointerId);
}
lens.addEventListener("pointerup", releaseLens);
lens.addEventListener("pointercancel", releaseLens);
lens.addEventListener("keydown", (e) => {
  const keys = {
    ArrowLeft: [-12, 0],
    ArrowRight: [12, 0],
    ArrowUp: [0, -12],
    ArrowDown: [0, 12],
  };
  if (keys[e.key]) {
    e.preventDefault();
    e.stopPropagation();
    positionLens(lensX + keys[e.key][0], lensY + keys[e.key][1]);
  }
});
book.addEventListener(
  "scroll",
  () => {
    if (lensOn) updateLens();
  },
  true,
);
bookViewport.addEventListener(
  "scroll",
  () => {
    if (lensOn) positionLens(lensX, lensY);
  },
  { passive: true },
);
window.addEventListener(
  "scroll",
  () => {
    if (lensOn) positionLens(lensX, lensY);
  },
  { passive: true },
);
window.addEventListener("resize", () => {
  if (!changing) render();
  layoutZoom();
});
const quotes = [
  "Jangan senyum-senyum sendiri pas baca isinya nanti. Udah, sana klik tombolnya.",
  "Aku di sini cuma buat mastiin kamu dapat banyak cinta.",
  "Orang yang bikin ini sayang banget sama kamu. Jelas, kan?",
];
let quoteIndex = 0;
$("#speech").addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  const text = $("#speech").lastElementChild;
  text.textContent = quotes[quoteIndex];
  text.classList.remove("quote-swap");
  void text.offsetWidth;
  text.classList.add("quote-swap");
});

const music = $("#backgroundMusic"),
  musicWidget = $("#musicWidget"),
  musicButton = $("#musicToggle"),
  musicStatus = $("#musicStatus");
music.src = musicUrl;
const musicVisibility = new IntersectionObserver(
  (entries) =>
    musicWidget.classList.toggle("is-shown", entries[0].isIntersecting),
  { threshold: 0 },
);
musicVisibility.observe($("#secondPage"));
let fadeFrame = 0,
  playAttempt = 0;
function cancelMusicFade() {
  if (fadeFrame) cancelAnimationFrame(fadeFrame);
  fadeFrame = 0;
}
function syncMusicUI() {
  const playing = !music.paused && !music.ended;
  musicWidget.classList.toggle("is-playing", playing);
  musicButton.setAttribute("aria-pressed", String(playing));
  musicButton.setAttribute(
    "aria-label",
    playing ? "Jeda musik" : "Putar musik",
  );
  musicButton.title = playing ? "Jeda musik" : "Putar musik";
  musicStatus.textContent = playing
    ? "Sedang diputar"
    : music.ended
      ? "Cuplikan selesai · putar lagi"
      : "Klik untuk putar";
}
function playMusic() {
  if (!musicUrl) {
    musicStatus.textContent = "Tambahkan URL audio di konfigurasi";
    return;
  }
  if (!music.paused && !music.ended) return;
  const attempt = ++playAttempt;
  cancelMusicFade();
  music.volume = 0;
  if (music.ended) music.currentTime = 0;

  const promise = music.play();
  if (promise && promise.then)
    promise
      .then(() => {
        if (attempt !== playAttempt || music.paused) return;
        const start = performance.now(),
          duration = reduced ? 0 : 2500;
        function fade(now) {
          if (attempt !== playAttempt || music.paused) return;
          const p = duration ? Math.min(1, (now - start) / duration) : 1;
          music.volume = Math.max(0, Math.min(1, musicTargetVolume * p));
          if (p < 1) fadeFrame = requestAnimationFrame(fade);
          else fadeFrame = 0;
        }
        fadeFrame = requestAnimationFrame(fade);
      })
      .catch(() => {
        if (attempt === playAttempt) {
          cancelMusicFade();
          syncMusicUI();
          musicStatus.textContent =
            "Audio tidak tersedia · klik untuk coba lagi";
        }
      });
}
music.addEventListener("play", syncMusicUI);
music.addEventListener("pause", syncMusicUI);
music.addEventListener("ended", syncMusicUI);
music.addEventListener("error", () => {
  cancelMusicFade();
  syncMusicUI();
  musicStatus.textContent = "Audio tidak tersedia · klik untuk coba lagi";
});
musicButton.addEventListener("click", () => {
  if (!music.paused && !music.ended) {
    playAttempt++;
    cancelMusicFade();
    music.pause();
  } else playMusic();
});
$("#openBook").addEventListener("click", () => {
  playMusic();
  if (reduced) {
    $("#sketchbook").scrollIntoView({ behavior: "auto" });
    return;
  }
  const overlay = $("#slashOverlay");
  overlay.classList.add("active");
  if (animeLib) {
    animeLib.remove(".slash-line");
    animeLib({
      targets: ".slash-line",
      strokeDashoffset: [1800, 0],
      duration: 650,
      delay: animeLib.stagger(80),
      easing: "easeInOutExpo",
    });
  } else
    document.querySelectorAll(".slash-line").forEach((el, i) =>
      el.animate([{ strokeDashoffset: 1800 }, { strokeDashoffset: 0 }], {
        duration: 650,
        delay: i * 80,
        easing: "ease-in-out",
        fill: "forwards",
      }),
    );
  setTimeout(
    () => $("#sketchbook").scrollIntoView({ behavior: "smooth" }),
    300,
  );
  setTimeout(() => {
    overlay.classList.remove("active");
    document.querySelectorAll(".slash-line").forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.style.strokeDashoffset = 1800;
    });
  }, 1100);
});
function celebrate() {
  const container = $("#confetti");
  const colors = ["#e62429", "#c8102e", "#f1eee6", "#171719"];
  container.replaceChildren();
  if (reduced) {
    $("#celebrate").textContent = "Selamat ulang tahun";
    return;
  }
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[i % colors.length];
    container.appendChild(piece);
    if (!animeLib)
      piece.animate(
        [
          { transform: "translateY(-20px) rotate(0)", opacity: 1 },
          {
            transform: `translate(${Math.random() * 120 - 60}px, ${innerHeight + 40}px) rotate(${Math.random() * 360}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 1800,
          delay: Math.random() * 300,
          easing: "ease-in",
          fill: "forwards",
        },
      );
  }
  if (animeLib)
    animeLib({
      targets: ".confetti-piece",
      translateY: () => innerHeight + 40,
      translateX: () => Math.random() * 180 - 90,
      rotate: () => Math.random() * 720,
      opacity: [1, 1, 0],
      duration: 2000,
      delay: animeLib.stagger(18),
      easing: "easeInQuad",
    });
  setTimeout(() => container.replaceChildren(), 3000);
}
render();
layoutZoom();

if (surpriseImage.trim()) {
  const img = $("#surpriseImage");
  img.onload = () => {
    img.style.display = "block";
    $("#surprisePlaceholder").style.display = "none";
  };
  img.onerror = () => {
    img.style.display = "none";
    $("#surprisePlaceholder").style.display = "flex";
  };
  img.src = surpriseImage.trim();
}
let openingGift = false;
$("#giftButton").addEventListener("click", () => {
  if (openingGift) return;
  openingGift = true;
  playMusic();
  const section = $("#surprise");
  section.classList.add("is-open");
  $("#giftButton").setAttribute("aria-expanded", "true");
  $("#giftButton").setAttribute(
    "aria-label",
    "Kotak terbuka, menuju halaman ucapan",
  );
  $("#surpriseHint").innerHTML =
    '<span class="hint-circle">♥</span> Kejutan! Sebentar ya, ceritanya segera dimulai…';
  if (!reduced && animeLib)
    animeLib({
      targets: ".burst-label",
      scale: [0.75, 1.12, 1],
      rotate: ["-12deg", "-5deg", "-12deg"],
      duration: 650,
      easing: "easeOutElastic(1, .6)",
    });

  setTimeout(
    () => {
      section.classList.add("is-leaving");
      setTimeout(
        () => {
          section.hidden = true;
          const page = $("#secondPage");
          page.hidden = false;
          page.classList.add("arriving");
          window.scrollTo({ top: 0, behavior: "instant" });
          $("#cover").setAttribute("tabindex", "-1");
          $("#cover").focus({ preventScroll: true });
        },
        reduced ? 0 : 500,
      );
    },
    reduced ? 450 : 2100,
  );
});

const condensationOptions = { speed: 1, dropAmount: 1, opacity: 1 };
function createCondensationRenderer(canvas, getOptions) {
  const context = canvas.getContext("2d");
  if (!context) return null;
  let width = 1,
    height = 1,
    dpr = 1,
    floorY = 1,
    baseMaxDrops = 120,
    maxDrops = 120;
  let lastCascade = 0,
    simulatedNow = 0,
    lastFrame = 0,
    drops = [],
    splashes = [];
  const bubbleSprites = new Map();
  function getBubbleSprite(radius) {
    const spriteRadius = Math.max(0.5, Math.round(radius * 2) / 2);
    if (bubbleSprites.has(spriteRadius)) return bubbleSprites.get(spriteRadius);
    const padding = Math.ceil(2 * dpr),
      size = Math.ceil(spriteRadius * 2 + padding * 2);
    const sprite = document.createElement("canvas");
    sprite.width = size;
    sprite.height = size;
    const ctx = sprite.getContext("2d"),
      center = size / 2,
      lit = spriteRadius / (4.4 * dpr);
    ctx.fillStyle = `rgba(235,55,70,${0.18 + lit * 0.22})`;
    ctx.beginPath();
    ctx.arc(center, center, spriteRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(225,45,61,${0.35 + lit * 0.35})`;
    ctx.lineWidth = 0.9 * dpr;
    ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${0.32 + lit * 0.3})`;
    ctx.beginPath();
    ctx.arc(
      center - spriteRadius * 0.32,
      center - spriteRadius * 0.36,
      Math.max(0.45 * dpr, spriteRadius * 0.24),
      0,
      Math.PI * 2,
    );
    ctx.fill();
    bubbleSprites.set(spriteRadius, sprite);
    return sprite;
  }
  function seedDrop(headStart = 0) {
    const margin = 8 * dpr,
      availableWidth = Math.max(1, width - margin * 2),
      availableHeight = Math.max(1, floorY - margin * 2);
    drops.push({
      x: margin + Math.random() * availableWidth,
      y: margin + Math.random() * availableHeight,
      r: (0.5 + headStart * 0.7) * dpr,
      rMax: (2.1 + Math.random() * 2.3) * dpr,
      grow: (0.0022 + Math.random() * 0.0032) * dpr,
      running: false,
      vy: 0,
    });
  }
  function resize(cssWidth, cssHeight) {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.width = Math.max(1, Math.floor(cssWidth * dpr));
    height = canvas.height = Math.max(1, Math.floor(cssHeight * dpr));
    canvas.style.width = cssWidth + "px";
    canvas.style.height = cssHeight + "px";
    floorY = Math.max(1, height - 2 * dpr);
    baseMaxDrops = Math.max(
      80,
      Math.min(240, Math.round((width * height) / (dpr * dpr) / 5200)),
    );
    maxDrops = Math.round(baseMaxDrops * getOptions().dropAmount);
    drops = [];
    splashes = [];
    bubbleSprites.clear();
    for (let i = 0; i < Math.round(maxDrops * 0.62); i++)
      seedDrop(Math.random() * 3);
  }
  function step(now, motionScale = 1) {
    if (drops.length < maxDrops && Math.random() < 0.34 * motionScale)
      seedDrop();
    if (now - lastCascade > 6400) {
      lastCascade = now;
      drops
        .filter((drop) => !drop.running)
        .sort((a, b) => b.r - a.r)
        .slice(0, 3)
        .forEach((drop) => {
          drop.running = true;
          drop.vy = 0.35 * dpr;
        });
    }
    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      if (!drop.running) {
        drop.r += drop.grow * motionScale;
        if (drop.r >= drop.rMax) {
          drop.running = true;
          drop.vy = 0.3 * dpr;
        }
        continue;
      }
      drop.vy = Math.min(drop.vy + 0.075 * dpr * motionScale, 5.4 * dpr);
      drop.y += drop.vy * motionScale;
      for (let j = drops.length - 1; j >= 0; j--) {
        const other = drops[j];
        if (other === drop || other.running) continue;
        const overlapsX =
            Math.abs(other.x - drop.x) < drop.r + other.r + 1.5 * dpr,
          overlapsY =
            other.y > drop.y - drop.r && other.y < drop.y + drop.vy + drop.r;
        if (overlapsX && overlapsY) {
          drop.r = Math.sqrt(drop.r * drop.r + other.r * other.r);
          drops.splice(j, 1);
          if (j < i) i--;
        }
      }
      if (drop.y >= floorY) {
        splashes.push({ x: drop.x, y: floorY, r0: drop.r, born: now });
        drops.splice(i, 1);
      }
    }
    splashes = splashes.filter((splash) => now - splash.born < 760);
  }
  function draw(now) {
    context.clearRect(0, 0, width, height);
    drops.forEach((drop) => {
      const sprite = getBubbleSprite(drop.r);
      context.drawImage(
        sprite,
        drop.x - sprite.width / 2,
        drop.y - sprite.height / 2,
      );
    });
    splashes.forEach((splash) => {
      const progress = (now - splash.born) / 760;
      if (progress < 0 || progress > 1) return;
      const radius = splash.r0 + progress * 16 * dpr;
      context.strokeStyle = `rgba(225,45,61,${(1 - progress) * 0.52})`;
      context.lineWidth = 1.1 * dpr;
      context.beginPath();
      context.ellipse(
        splash.x,
        splash.y,
        radius,
        radius * 0.34,
        0,
        0,
        Math.PI * 2,
      );
      context.stroke();
    });
  }
  return {
    resize,
    render(now) {
      const options = getOptions();
      maxDrops = Math.round(baseMaxDrops * options.dropAmount);
      const delta = lastFrame ? Math.min(50, now - lastFrame) : 16.67;
      lastFrame = now;
      simulatedNow += delta * options.speed;
      step(simulatedNow, options.speed);
      draw(simulatedNow);
    },
    drawStatic() {
      draw(simulatedNow);
    },
    interact(x, y) {
      if (drops.length >= maxDrops + 12) drops.shift();
      drops.push({
        x: x * dpr,
        y: y * dpr,
        r: 1.6 * dpr,
        rMax: (2.6 + Math.random()) * dpr,
        grow: 0.004 * dpr,
        running: false,
        vy: 0,
      });
    },
  };
}
const condensationCanvas = $("#ambientBg");
const condensation = createCondensationRenderer(
  condensationCanvas,
  () => condensationOptions,
);
if (condensation) {
  let condensationFrame = 0,
    lastPointerDrop = 0;
  condensationCanvas.style.opacity = condensationOptions.opacity;
  const resizeCondensation = () => {
    condensation.resize(innerWidth, innerHeight);
    condensation.drawStatic();
  };
  const tickCondensation = (now) => {
    condensationFrame = 0;
    condensation.render(now);
    if (!document.hidden && !reduced)
      condensationFrame = requestAnimationFrame(tickCondensation);
  };
  resizeCondensation();
  if (!reduced) condensationFrame = requestAnimationFrame(tickCondensation);
  window.addEventListener("resize", resizeCondensation, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (condensationFrame) cancelAnimationFrame(condensationFrame);
      condensationFrame = 0;
    } else if (!reduced && !condensationFrame)
      condensationFrame = requestAnimationFrame(tickCondensation);
  });
  window.addEventListener(
    "pointermove",
    (e) => {
      if (
        reduced ||
        e.pointerType === "touch" ||
        e.target.closest("button,a,.lens,.book")
      )
        return;
      const now = performance.now();
      if (now - lastPointerDrop < 450) return;
      lastPointerDrop = now;
      condensation.interact(e.clientX, e.clientY);
    },
    { passive: true },
  );
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (reduced || e.target.closest("button,a,.lens,.book")) return;
      condensation.interact(e.clientX, e.clientY);
    },
    { passive: true },
  );
}
import("https://cdn.jsdelivr.net/npm/motion@latest/+esm")
  .then((m) => {
    if (reduced) return;
    m.animate(
      ".hero-copy > *",
      { opacity: [0, 1], y: [24, 0] },
      { duration: 0.8, delay: m.stagger(0.09), ease: [0.22, 1, 0.36, 1] },
    );
    m.animate(
      ".hero-spread",
      { opacity: [0, 1], y: [35, 0], rotate: [-4, -1] },
      { type: "spring", stiffness: 85, damping: 18, delay: 0.18 },
    );
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          m.animate(
            ".section-head > *",
            { opacity: [0, 1], y: [20, 0] },
            { duration: 0.7, delay: m.stagger(0.09), ease: "easeOut" },
          );
          m.animate(
            "#bookStage",
            { opacity: [0, 1], y: [48, 0] },
            { type: "spring", stiffness: 90, damping: 19 },
          );
          io.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    io.observe($("#sketchbook"));
    document
      .querySelectorAll(".cta,.book-arrow,.book-controls button")
      .forEach((el) => {
        el.addEventListener("pointerdown", () =>
          m.animate(el, { scale: 0.94 }, { duration: 0.12 }),
        );
        el.addEventListener("pointerup", () =>
          m.animate(
            el,
            { scale: 1 },
            { type: "spring", stiffness: 400, damping: 18 },
          ),
        );
        el.addEventListener("pointercancel", () =>
          m.animate(el, { scale: 1 }, { duration: 0.12 }),
        );
      });
  })
  .catch(() => {});
import("https://cdn.jsdelivr.net/npm/animejs@3.2.2/+esm")
  .then((m) => {
    animeLib = m.default || m;
  })
  .catch(() => {});

/* ═══ Loading Screen ═══ */
(async function initPreloader() {
  const preloader = $("#preloader");
  const emblem = $("#preloaderEmblem");
  const percentEl = $("#preloaderPercent");
  const textEl = $("#preloaderText");
  if (!preloader) return;

  document.body.classList.add("is-loading");

  let anime = animeLib;
  if (!anime) {
    try {
      const mod =
        await import("https://cdn.jsdelivr.net/npm/animejs@3.2.2/+esm");
      anime = mod.default || mod;
      animeLib = anime;
    } catch (_) {}
  }

  if (emblem) {
    emblem.addEventListener("pointerdown", () => {
      if (anime) {
        anime.remove(emblem);
        anime({
          targets: emblem,
          scale: [0.88, 1.12, 1],
          duration: 550,
          easing: "easeOutElastic(1, .5)",
        });
      }
    });
  }

  const assetUrls = [
    "/assets/hero.png",
    surpriseImage,
    ...memoryPages.map((p) => p.image),
  ]
    .map((url) => String(url || "").trim())
    .filter(Boolean);

  const uniqueUrls = [...new Set(assetUrls)];
  const totalTasks = uniqueUrls.length + 2;
  let completedTasks = 0;
  let displayedProgress = 0;

  const statusMessages = [
    "Preparing the pages of our story…",
    "Framing the best memories…",
    "Sealing your birthday surprise…",
    "Almost ready for you…",
  ];

  function updateVisualProgress(targetPercent) {
    if (anime) {
      const counter = { val: displayedProgress };
      anime({
        targets: counter,
        val: targetPercent,
        duration: 320,
        easing: "easeOutQuad",
        update: () => {
          displayedProgress = Math.round(counter.val);
          if (percentEl) percentEl.textContent = displayedProgress + "%";
          if (textEl) {
            const msgIdx = Math.min(
              statusMessages.length - 1,
              Math.floor((displayedProgress / 100) * statusMessages.length),
            );
            textEl.textContent = statusMessages[msgIdx];
          }
        },
      });

      anime({
        targets: ".loader-ring",
        strokeDashoffset: 277 * (1 - targetPercent / 100),
        duration: 350,
        easing: "easeOutCubic",
      });
      anime({
        targets: ".loader-heart",
        strokeDashoffset: 165 * (1 - targetPercent / 100),
        duration: 350,
        easing: "easeOutCubic",
      });
    } else {
      displayedProgress = Math.round(targetPercent);
      if (percentEl) percentEl.textContent = displayedProgress + "%";
    }
  }

  function markTaskDone() {
    completedTasks++;
    const pct = Math.min(100, Math.round((completedTasks / totalTasks) * 100));
    updateVisualProgress(pct);
  }

  const imagePromises = uniqueUrls.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => {
          markTaskDone();
          resolve();
        };
        img.src = src;
      }),
  );

  const fontPromise = (
    document.fonts ? document.fonts.ready : Promise.resolve()
  ).then(() => markTaskDone());

  const windowLoadPromise =
    document.readyState === "complete"
      ? Promise.resolve().then(() => markTaskDone())
      : new Promise((resolve) =>
          window.addEventListener(
            "load",
            () => {
              markTaskDone();
              resolve();
            },
            { once: true },
          ),
        );

  const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 8000));

  await Promise.race([
    Promise.all([...imagePromises, fontPromise, windowLoadPromise]),
    timeoutPromise,
  ]);

  updateVisualProgress(100);
  if (textEl) textEl.textContent = "Siap!";

  setTimeout(() => {
    document.body.classList.remove("is-loading");

    if (anime && !reduced) {
      anime({
        targets: ".preloader-inner",
        opacity: [1, 0],
        scale: [1, 0.94],
        duration: 350,
        easing: "easeInQuad",
      });
      anime({
        targets: preloader,
        translateY: ["0%", "-100%"],
        duration: 750,
        delay: 150,
        easing: "easeInOutExpo",
        complete: () => preloader.remove(),
      });
      anime({
        targets: ".surprise-copy > *, .surprise-visual",
        opacity: [0, 1],
        translateY: [22, 0],
        delay: anime.stagger(80, { start: 300 }),
        duration: 650,
        easing: "easeOutCubic",
      });
    } else {
      preloader.remove();
    }
  }, 400);
})();
