/* =========================================================
   KONFIGURASI ONLINE (Formspree) & DETEKSI LOKAL
   ========================================================= */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xbgypzdj";
const IS_LOCAL_HOST =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";
  
  /* =========================================================
   KONFIGURASI & DATA CADANGAN PROYEK
   (Data cadangan otomatis dipakai jika PHP/MySQL sedang offline)
   ========================================================= */
const ALLOWED_PROJECT_THEMES = new Set([
  "visual-indigo",
  "visual-cyan",
  "visual-violet",
  "visual-emerald",
  "visual-amber",
  "visual-rose"
]);

const FALLBACK_PROJECTS = [
  {
    id: "toko-kelontong",
    badge: "Riset & Web",
    ikon: "🛒",
    tema: "visual-indigo",
    kategori: "web system",
    title: "Sistem Informasi Penjualan Toko Kelontong",
    shortDesc: "Perancangan proposal & konsep web penjualan bertema Sistem Cerdas lengkap dengan kerangka konseptual dan pemodelan alur.",
    desc: "Perancangan proposal penelitian dan konsep sistem informasi penjualan berbasis web bertema Sistem Cerdas untuk membantu pencatatan transaksi dan analisis stok toko kelontong.",
    features: [
      "Tinjauan pustaka serta tabel perbandingan penelitian terdahulu.",
      "Penyusunan kerangka konseptual dan alur kerja sistem penjualan.",
      "Rancangan struktur data barang, transaksi, dan laporan harian.",
      "Dokumentasi referensi ilmiah terkelola rapi dengan Zotero."
    ],
    tech: ["Perancangan Web", "Sistem Cerdas", "Analisis Sistem", "Zotero"]
  },
  {
    id: "rekomendasi-menu",
    badge: "Python App",
    ikon: "🍽️",
    tema: "visual-cyan",
    kategori: "python",
    title: "Aplikasi Rekomendasi Menu Makanan",
    shortDesc: "Aplikasi GUI Tkinter yang mengelola data CSV menu makanan dengan Selection Sort, Insertion Sort, dan metode SAW.",
    desc: "Aplikasi desktop berbasis Python Tkinter yang membaca daftar menu dari file CSV dan memberikan rekomendasi terbaik menggunakan metode Simple Additive Weighting (SAW).",
    features: [
      "Pengurutan harga dengan Selection Sort dan rating/skor SAW dengan Insertion Sort.",
      "Input bobot kriteria dinamis serta validasi pembaruan rating pengguna.",
      "Penyimpanan dan pembacaan data menu otomatis menggunakan format CSV.",
      "Antarmuka Tkinter berukuran lega yang mudah digunakan."
    ],
    tech: ["Python", "Tkinter", "CSV", "Selection & Insertion Sort", "Metode SAW"]
  },
  {
    id: "tugasku",
    badge: "UI/UX & Dashboard",
    ikon: "📋",
    tema: "visual-violet",
    kategori: "web system",
    title: "TugasKu — Dashboard Manajemen Tugas",
    shortDesc: "Perancangan wireframe papan Kanban & kalender yang dikembangkan menjadi prototipe dashboard interaktif untuk demo aplikasi.",
    desc: "Perancangan dan pengembangan antarmuka manajemen tugas dari sketsa wireframe papan Kanban & kalender menjadi prototipe aplikasi web interaktif.",
    features: [
      "Iterasi tata letak Kanban Board (01-A) dan tampilan Kalender (01-B).",
      "Navigasi sidebar, panel notifikasi, beranda, dan pengaturan interaktif.",
      "Pengelompokan tugas mata kuliah secara visual dan terstruktur.",
      "Dokumentasi sketsa dan diagram menggunakan draw.io."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "UI/UX Wireframe", "draw.io"]
  },
  {
    id: "card-generator",
    badge: "Canvas Tool",
    ikon: "🪪",
    tema: "visual-emerald",
    kategori: "web",
    title: "Gamer Profile Card Generator",
    shortDesc: "Pembuat kartu profil digital berbasis HTML5 Canvas dengan pilihan tema visual, crop avatar otomatis, dan ekspor PNG.",
    desc: "Aplikasi web berbasis HTML5 Canvas untuk merancang dan mengekspor kartu profil digital berukuran presisi langsung dari browser tanpa server tambahan.",
    features: [
      "Pilihan beberapa tema warna modern yang langsung terlihat di pratinjau.",
      "Fitur unggah avatar dengan pemotongan proporsional otomatis (cover-crop).",
      "Ekspor hasil desain kartu ke format gambar PNG beresolusi jernih.",
      "Antarmuka responsif dengan pemisahan file HTML, CSS, dan JS yang rapi."
    ],
    tech: ["HTML5 Canvas", "CSS3", "JavaScript", "Export PNG"]
  },
  {
    id: "scoreboard",
    badge: "Live UI",
    ikon: "📊",
    tema: "visual-amber",
    kategori: "web",
    title: "Live Broadcast Scoreboard",
    shortDesc: "Tampilan papan skor layar penuh yang modern, responsif di desktop maupun ponsel, dengan kontrol navigasi interaktif.",
    desc: "Tampilan papan skor layar penuh bergaya siaran langsung yang responsif, modern, dan dilengkapi kontrol interaktif untuk pembaruan skor secara cepat.",
    features: [
      "Tata letak layar penuh proporsional untuk desktop maupun layar ponsel.",
      "Navigasi kontrol interaktif untuk mengubah nilai dan status pertandingan.",
      "Desain modern dengan kontras tinggi agar mudah dibaca dari jarak jauh.",
      "Struktur kode modular sehingga mudah dimodifikasi sesuai kebutuhan."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Layout"]
  },
  {
    id: "basis-data",
    badge: "Database",
    ikon: "🧩",
    tema: "visual-rose",
    kategori: "system",
    title: "Perancangan Basis Data & Pemodelan Sistem",
    shortDesc: "Pemodelan relasi entitas Many-to-Many, skema SQL MySQL, diagram HIPO, serta DFD Level 0 untuk alur sistem akademik.",
    desc: "Kumpulan studi kasus perancangan basis data relasional dan diagram alur sistem untuk kebutuhan akademik dan pengembangan aplikasi informasi.",
    features: [
      "Pemodelan Entity Relationship Diagram (ERD) dengan relasi Many-to-Many.",
      "Visualisasi alur proses menggunakan HIPO Chart dan DFD Level 0.",
      "Penyusunan skema tabel dan pengujian koneksi database MySQL.",
      "Diagram terstruktur yang rapi dan siap diimplementasikan ke aplikasi."
    ],
    tech: ["MySQL", "ERD", "DFD Level 0", "HIPO", "Flowgorithm"]
  }
];

const projectsMap = new Map();

/* =========================================================
   1. TEMA TERANG / GELAP
   ========================================================= */
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeIcon.textContent = isDark ? "☀️" : "🌙";
    toggleBtn.setAttribute("aria-label", isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
  };

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("syandhu-theme") || "light";
  } catch {
    savedTheme = "light";
  }
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("syandhu-theme", next);
    } catch {
      // Abaikan jika penyimpanan browser dibatasi
    }
  });
}

/* =========================================================
   2. NAVIGASI, MENU MOBILE & BACK TO TOP
   ========================================================= */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = [...document.querySelectorAll(".nav-link")];
  const backToTop = document.getElementById("back-to-top");

  const closeMenu = () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target)) closeMenu();
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 24);
    backToTop.classList.toggle("show", y > 450);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
    });
  }, { rootMargin: "-40% 0px -50% 0px" });

  sections.forEach((sec) => observer.observe(sec));
}

/* =========================================================
   3. MESIN 3D INTERAKTIF DI HTML5 CANVAS (Tanpa Library)
   ========================================================= */
function initHero3DCanvas() {
  const canvas = document.getElementById("hero-3d-canvas");
  const stage = document.getElementById("canvas-stage");
  if (!canvas || !stage) return;

  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const phi = (1 + Math.sqrt(5)) / 2;
  const rawIco = [
    [-1,  phi,  0], [ 1,  phi,  0], [-1, -phi,  0], [ 1, -phi,  0],
    [ 0, -1,  phi], [ 0,  1,  phi], [ 0, -1, -phi], [ 0,  1, -phi],
    [ phi,  0, -1], [ phi,  0,  1], [-phi,  0, -1], [-phi,  0,  1]
  ];

  const icoEdges = [];
  const edgeSet = new Set();
  for (let i = 0; i < rawIco.length; i++) {
    for (let j = i + 1; j < rawIco.length; j++) {
      const dx = rawIco[i][0] - rawIco[j][0];
      const dy = rawIco[i][1] - rawIco[j][1];
      const dz = rawIco[i][2] - rawIco[j][2];
      if (Math.abs(dx * dx + dy * dy + dz * dz - 4) < 0.01) {
        icoEdges.push([i, j]);
        edgeSet.add(`${i}-${j}`);
      }
    }
  }

  const icoFaces = [];
  for (let i = 0; i < rawIco.length; i++) {
    for (let j = i + 1; j < rawIco.length; j++) {
      if (!edgeSet.has(`${i}-${j}`)) continue;
      for (let k = j + 1; k < rawIco.length; k++) {
        if (edgeSet.has(`${i}-${k}`) && edgeSet.has(`${j}-${k}`)) {
          icoFaces.push([i, j, k]);
        }
      }
    }
  }

  const icoVerts = rawIco.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const octVerts = [
    { x:  0.52, y:  0, z:  0 }, { x: -0.52, y:  0, z:  0 },
    { x:  0, y:  0.52, z:  0 }, { x:  0, y: -0.52, z:  0 },
    { x:  0, y:  0, z:  0.52 }, { x:  0, y:  0, z: -0.52 }
  ];
  const octEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];

  const particles = [];
  for (let i = 0; i < 42; i++) {
    const angle = (i / 42) * Math.PI * 2;
    const ring = i % 2 === 0 ? 1.42 : 1.56;
    const tilt = i % 2 === 0 ? 0.48 : -0.62;
    const px = Math.cos(angle) * ring;
    const pz = Math.sin(angle) * ring;
    const py = Math.sin(angle) * Math.sin(tilt) * ring * 0.45;
    particles.push({ x: px, y: py, z: pz * Math.cos(tilt), size: i % 3 === 0 ? 3.2 : 2.1 });
  }

  let rotX = -0.35;
  let rotY = 0.5;
  let velX = 0;
  let velY = 0.0055;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let width = 0;
  let height = 0;

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  stage.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.008;
    velX = dy * 0.008;
    rotY += velY;
    rotX += velX;
  });

  const endDrag = () => { isDragging = false; };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  const rotatePoint = (p, ax, ay) => {
    const cosY = Math.cos(ay), sinY = Math.sin(ay);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    const cosX = Math.cos(ax), sinX = Math.sin(ax);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  };

  const project = (p, radius) => {
    const dist = 4.2;
    const scale = (radius * 2.9) / (dist - p.z);
    return {
      x: width / 2 + p.x * scale,
      y: height / 2 + p.y * scale,
      z: p.z,
      scale
    };
  };

  const light = { x: -0.45, y: -0.65, z: 0.61 };
  let tick = 0;

  const draw = () => {
    tick += 0.012;
    const isDark = document.documentElement.dataset.theme === "dark";
    const radius = Math.min(width, height) * 0.34;

    if (!isDragging && !prefersReduced) {
      rotY += velY;
      rotX += velX;
      velY += (0.0048 - velY) * 0.03;
      velX *= 0.94;
    }

    ctx.clearRect(0, 0, width, height);

    const shadowGrad = ctx.createRadialGradient(
      width / 2, height * 0.84, 6,
      width / 2, height * 0.84, radius * 1.15
    );
    shadowGrad.addColorStop(0, isDark ? "rgba(34, 211, 238, 0.22)" : "rgba(79, 70, 229, 0.2)");
    shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(width / 2, height * 0.84, radius * 1.05, radius * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    const projParticles = particles
      .map((p) => {
        const rp = rotatePoint(p, rotX * 0.45 + Math.sin(tick) * 0.12, -rotY * 0.65 + tick * 0.4);
        return { ...project(rp, radius), size: p.size };
      })
      .sort((a, b) => a.z - b.z);

    const drawParticle = (pt) => {
      const alpha = Math.max(0.22, Math.min(0.95, (pt.z + 1.8) / 3.2));
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size * (0.7 + alpha * 0.45), 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(34, 211, 238, ${alpha.toFixed(2)})`
        : `rgba(79, 70, 229, ${(alpha * 0.8).toFixed(2)})`;
      ctx.fill();
    };

    projParticles.filter((p) => p.z < 0).forEach(drawParticle);

    const octProj = octVerts.map((v) => project(rotatePoint(v, -rotX * 1.4, -rotY * 1.5 - tick), radius));
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = isDark ? "rgba(34, 211, 238, 0.85)" : "rgba(8, 145, 178, 0.72)";
    octEdges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(octProj[a].x, octProj[a].y);
      ctx.lineTo(octProj[b].x, octProj[b].y);
      ctx.stroke();
    });

    const icoWorld = icoVerts.map((v) => rotatePoint(v, rotX, rotY));
    const icoProj = icoWorld.map((v) => project(v, radius));

    const sortedFaces = icoFaces
      .map(([i, j, k]) => {
        const a = icoWorld[i], b = icoWorld[j], c = icoWorld[k];
        const avgZ = (a.z + b.z + c.z) / 3;

        const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
        const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;

        const cx = (a.x + b.x + c.x) / 3;
        const cy = (a.y + b.y + c.y) / 3;
        if (nx * cx + ny * cy + nz * avgZ < 0) {
          nx = -nx; ny = -ny; nz = -nz;
        }
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;

        const diff = Math.max(0, nx * light.x + ny * light.y + nz * light.z);
        return { i, j, k, avgZ, nz, diff };
      })
      .sort((a, b) => a.avgZ - b.avgZ);

    sortedFaces.forEach(({ i, j, k, nz, diff }) => {
      const p1 = icoProj[i], p2 = icoProj[j], p3 = icoProj[k];
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();

      if (nz > -0.1) {
        if (isDark) {
          const r = Math.round(68 + diff * 70);
          const g = Math.round(85 + diff * 125);
          const b = Math.round(210 + diff * 45);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.12 + diff * 0.24).toFixed(2)})`;
        } else {
          const r = Math.round(79 + diff * 125);
          const g = Math.round(100 + diff * 125);
          const b = Math.round(229 + diff * 26);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.14 + diff * 0.28).toFixed(2)})`;
        }
        ctx.fill();
      }

      ctx.lineWidth = nz > 0 ? 1.45 : 0.8;
      ctx.strokeStyle = isDark
        ? `rgba(165, 180, 252, ${(nz > 0 ? 0.65 : 0.16).toFixed(2)})`
        : `rgba(79, 70, 229, ${(nz > 0 ? 0.58 : 0.16).toFixed(2)})`;
      ctx.stroke();
    });

    icoProj.forEach((pt) => {
      const front = pt.z > 0;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, front ? 3.8 : 2.3, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? (front ? "#22d3ee" : "rgba(129, 140, 248, 0.45)")
        : (front ? "#4f46e5" : "rgba(79, 70, 229, 0.35)");
      ctx.fill();
    });

    projParticles.filter((p) => p.z >= 0).forEach(drawParticle);

    if (!document.hidden) {
      requestAnimationFrame(draw);
    } else {
      document.addEventListener("visibilitychange", () => requestAnimationFrame(draw), { once: true });
    }
  };

  requestAnimationFrame(draw);
}

/* =========================================================
   4. EFEK 3D TILT + GLARE (Untuk Kartu Statis & Dinamis)
   ========================================================= */
function attachTiltEffect(card) {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || prefersReduced || card.dataset.tiltReady === "true") return;

  card.dataset.tiltReady = "true";

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 7.5;
    const rotateX = -((y - centerY) / centerY) * 7.5;

    card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
  });
}

function initTiltCards() {
  document.querySelectorAll(".tilt-card").forEach(attachTiltEffect);
}

/* =========================================================
   5. FILTER KEAHLIAN & PROYEK
   ========================================================= */
function applyActiveProjectFilter() {
  const activeBtn = document.querySelector("#project-filters .filter-btn.active");
  const target = activeBtn ? activeBtn.getAttribute("data-project-filter") : "all";

  document.querySelectorAll(".project-card").forEach((card) => {
    const cats = (card.getAttribute("data-project-cat") || "").trim().split(/\s+/);
    const show = target === "all" || cats.includes(target);
    card.classList.toggle("is-hidden", !show);
  });
}

function initFilters() {
  const setupFilter = (btnSelector, cardSelector, filterAttr, catAttr) => {
    const buttons = document.querySelectorAll(btnSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const target = btn.getAttribute(filterAttr);
        document.querySelectorAll(cardSelector).forEach((card) => {
          const cats = (card.getAttribute(catAttr) || "").trim().split(/\s+/);
          const show = target === "all" || cats.includes(target);
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  };

  setupFilter("[data-skill-filter]", ".skill-card", "data-skill-filter", "data-skill-cat");
  setupFilter("[data-project-filter]", ".project-card", "data-project-filter", "data-project-cat");
}

/* =========================================================
   6. MODAL DETAIL PROYEK (Event Delegation untuk Data DB)
   ========================================================= */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const badge = document.getElementById("modal-badge");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-desc");
  const features = document.getElementById("modal-features");
  const tech = document.getElementById("modal-tech");

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-detail");
    if (!btn) return;

    const data = projectsMap.get(String(btn.dataset.projectId));
    if (!data) return;

    badge.textContent = data.badge || "Proyek";
    title.textContent = data.title || "";
    desc.textContent = data.desc || "";

    features.innerHTML = "";
    (data.features || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      features.appendChild(li);
    });

    tech.innerHTML = "";
    (data.tech || []).forEach((item) => {
      const span = document.createElement("span");
      span.textContent = item;
      tech.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* =========================================================
   7. MUAT & RENDER PROYEK 3D DARI ambil_proyek.php
   ========================================================= */
function renderProjectCards(projects) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = "";
  projectsMap.clear();

  if (!projects.length) {
    const empty = document.createElement("div");
    empty.className = "glass-card projects-empty";
    empty.textContent = "Belum ada data proyek di database. Tambahkan baris baru di tabel proyek lewat phpMyAdmin.";
    grid.appendChild(empty);
    return;
  }

  projects.forEach((item) => {
    const idKey = String(item.id);
    projectsMap.set(idKey, item);

    const card = document.createElement("article");
    card.className = "glass-card tilt-card project-card reveal visible";
    card.setAttribute("data-project-cat", item.kategori || "");

    const glare = document.createElement("div");
    glare.className = "card-glare";
    glare.setAttribute("aria-hidden", "true");

    const layer = document.createElement("div");
    layer.className = "depth-layer";

    const visual = document.createElement("div");
    const themeClass = ALLOWED_PROJECT_THEMES.has(item.tema) ? item.tema : "visual-indigo";
    visual.className = `project-visual ${themeClass}`;

    const typeSpan = document.createElement("span");
    typeSpan.className = "project-type";
    typeSpan.textContent = item.badge || "Proyek";

    const glyphSpan = document.createElement("span");
    glyphSpan.className = "visual-glyph";
    glyphSpan.setAttribute("aria-hidden", "true");
    glyphSpan.textContent = item.ikon || "💡";

    visual.append(typeSpan, glyphSpan);

    const heading = document.createElement("h3");
    heading.textContent = item.title || "";

    const summary = document.createElement("p");
    summary.textContent = item.shortDesc || "";

    const tagRow = document.createElement("div");
    tagRow.className = "tag-row";
    (item.tech || []).slice(0, 3).forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      tagRow.appendChild(span);
    });

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "btn-detail";
    detailBtn.dataset.projectId = idKey;
    detailBtn.textContent = "Lihat Detail →";

    layer.append(visual, heading, summary, tagRow, detailBtn);
    card.append(glare, layer);
    grid.appendChild(card);

    attachTiltEffect(card);
  });

  applyActiveProjectFilter();
}

async function loadProjectsFromDB() {
  const statusEl = document.getElementById("projects-status");

  // Di GitHub Pages (bukan localhost), langsung tampilkan data proyek statis
  if (!IS_LOCAL_HOST) {
    renderProjectCards(FALLBACK_PROJECTS);
    if (statusEl) statusEl.textContent = "";
    return;
  }

  if (statusEl) statusEl.textContent = "Memuat daftar proyek dari database...";

  try {
    const res = await fetch("ambil_proyek.php", { cache: "no-store" });
    const result = await res.json();

    if (!res.ok || result.status !== "success" || !Array.isArray(result.data)) {
      throw new Error(result.message || "Format respons tidak sesuai.");
    }

    renderProjectCards(result.data);
    if (statusEl) {
      statusEl.textContent = `Menampilkan ${result.data.length} proyek langsung dari database MySQL.`;
    }
  } catch (err) {
    console.warn("Server PHP/MySQL belum aktif, memakai data cadangan:", err);
    renderProjectCards(FALLBACK_PROJECTS);
    if (statusEl) statusEl.textContent = "";
  }
}

/* =========================================================
   8. SCROLL REVEAL & ANIMASI PROGRESS BAR
   ========================================================= */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  const bars = document.querySelectorAll(".skill-bar-fill");

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");

      entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });

      obs.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  items.forEach((el) => observer.observe(el));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bars.forEach((bar) => { bar.style.width = `${bar.dataset.level}%`; });
  }
}

/* =========================================================
   9. FORM KONTAK (Otomatis: simpan_pesan.php di localhost,
      Formspree saat online di GitHub Pages)
   ========================================================= */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4200);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message) {
      showToast("Mohon lengkapi nama, email, dan pesan terlebih dahulu.");
      return;
    }

    if (!emailValid) {
      showToast("Format alamat email belum valid.");
      return;
    }

    // Jika sedang online tetapi endpoint Formspree belum diganti
    if (!IS_LOCAL_HOST && FORMSPREE_ENDPOINT.includes("KODE_FORM_KAMU")) {
      showToast("Endpoint Formspree belum diisi di script.js.");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim...";

    try {
      if (IS_LOCAL_HOST) {
        const res = await fetch("simpan_pesan.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });

        let data = {};
        try {
          data = await res.json();
        } catch {
          data = {};
        }

        showToast(data.message || "Terjadi kesalahan saat menyimpan pesan.");
        if (res.ok && data.status === "success") {
          form.reset();
        }
      } else {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            message,
            _subject: `Pesan Portofolio dari ${name}`
          })
        });

        let data = {};
        try {
          data = await res.json();
        } catch {
          data = {};
        }

        if (res.ok) {
          showToast(`Terima kasih, ${name}! Pesanmu berhasil terkirim.`);
          form.reset();
        } else {
          const errorMsg = Array.isArray(data.errors)
            ? data.errors.map((err) => err.message).join(" ")
            : data.error || "Gagal mengirim pesan. Coba lagi nanti.";
          showToast(errorMsg);
        }
      }
    } catch {
      showToast(
        IS_LOCAL_HOST
          ? "Gagal terhubung ke server. Pastikan Apache & MySQL aktif."
          : "Gagal mengirim pesan. Periksa koneksi internet lalu coba lagi."
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Kirim Pesan";
    }
  });
}
/* =========================================================
   INISIALISASI SAAT HALAMAN SIAP
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initTheme();
  initNavigation();
  initHero3DCanvas();
  initTiltCards();
  initFilters();
  initProjectModal();
  initScrollReveal();
  initContactForm();
  loadProjectsFromDB();
});

