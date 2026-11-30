// ============================================================
//  ДАННЫЕ
// ============================================================
const graffitiData = [
  {
    id: 1, lat: 52.503611, lng: 13.443889, color: "#ff2d95",
    title: "Bruderkuss",
    address: "East Side Gallery, Mühlenstraße, Friedrichshain",
    description: "«Mein Gott, hilf mir, diese tödliche Liebe zu überleben» («Боже мой, помоги мне пережить эту смертельную любовь») — картина Дмитрия Врубеля с объятием Леонида Брежнева и Эриха Хонеккера в честь 30-летия ГДР. Одна из самых узнаваемых работ East Side Gallery.",
    image: "images/brotherly-kiss.jpg",
  },
  {
    id: 2, lat: 52.50717, lng: 13.43628, color: "#ffe600",
    title: "Es geschah im November",
    address: "East Side Gallery, Mühlenstraße, Friedrichshain",
    description: "Мрачная фреска Кани Алави, созданная в 1990 году. Абстрактная работа изображает день падения Берлинской стены и эмоции восточных немцев, пересекающих границу.",
    image: "images/es-geschah-im-november.jpg",
  },
  {
    id: 3, lat: 52.51475, lng: 13.33601, color: "#39ff14",
    title: "Weltbaum I",
    address: "Siegmunds Hof 21 (Bachstraße 111), Hansaviertel, Mitte",
    description: "Мурал Бена Вагина (1975) — одна из первых масштабных настенных росписей Берлина. Оригинал утрачен к 2018 году из-за повреждений и строительства, но работа считается важной вехой стрит-арта города.",
    image: "images/weltbaum-i.jpg",
  },
  {
    id: 4, lat: 52.505022, lng: 13.439695, color: "#00e5ff",
    title: "Toleranz",
    address: "East Side Gallery, Mühlenstraße, Friedrichshain",
    description: "Работа американской художницы Мэри Макки (1990). Фреска разделена на две части: на первой лица хмурятся, отвернувшись друг от друга, на второй — улыбаются. Тема — культурная толерантность.",
    image: "images/tolerance.jpg",
  },
  {
    id: 5, lat: 52.50491, lng: 13.43942, color: "#ff6a00",
    title: "Schiller, Goethe und Einstein",
    address: "East Side Gallery, Mühlenstraße, Friedrichshain",
    description: "Мурал с портретами трёх ключевых фигур немецкой культуры и науки. Шиллер и Гёте представляют веймарский классицизм, а Эйнштейн создаёт диалог между эпохами — от философии к науке XX века.",
    image: "images/schiller-goethe-einstein.jpg",
  },
  {
    id: 6, lat: 52.5031, lng: 13.4447, color: "#a020f0",
    title: "Kapitalist Karl Marx",
    address: "East Side Gallery, Mühlenstraße, Friedrichshain",
    description: "Работа Покраса Лампаса (Арсений Пыженков). Художник иронично обыгрывает парадокс: Карл Маркс критиковал капитализм, а его имя в названии напрямую связано со словом «капиталист».",
    image: "images/capitalist-karl-marx.jpg",
  },
  {
    id: 7, lat: 52.50092, lng: 13.44503, color: "#ff69b4",
    title: "Pink Man",
    address: "Falckensteinstraße 47, Kreuzberg",
    description: "Мурал художника Blu (2007), созданный для фестиваля Backjumps. Огромный розовый монстр, состоящий из сотен маленьких человечков, который поедает сам себя. Работа критикует жестокость и бессмысленность общества потребления.",
    image: "images/pink-man.jpg",
  },
  {
    id: 8, lat: 52.49964, lng: 13.42594, color: "#696969",
    title: "Nature Morte",
    address: "Oranienstraße 2, Kreuzberg",
    description: "Чёрно-белая фреска бельгийского художника Roa (2011), созданная в рамках фестиваля Transit. На стене изображены мёртвые заяц, цапля и косуля, подвешенные за лапы — высказывание против охоты ради удовольствия.",
    image: "images/nature-morte.jpg",
  },
];
// ============================================================
//  КАРТА
// ============================================================
const BERLIN_CENTER = [52.5200, 13.4050];
const BERLIN_ZOOM   = 12;

const map = L.map("map", {
  center: BERLIN_CENTER,
  zoom: BERLIN_ZOOM,
  minZoom: 10,
  maxZoom: 20,
  zoomControl: false,
});

L.control.zoom({ position: "topright" }).addTo(map);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxNativeZoom: 19,
  maxZoom: 20,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// ============================================================
//  ФИЧА №3: Кнопка «Домой» — возврат к обзору Берлина
// ============================================================
const HomeControl = L.Control.extend({
  options: { position: "topright" },
  onAdd() {
    const btn = L.DomUtil.create("button", "home-btn");
    btn.innerHTML = "⌂";
    btn.title = "Показать весь Берлин";
    btn.addEventListener("click", () => {
      map.flyTo(BERLIN_CENTER, BERLIN_ZOOM, { duration: 1.2 });
    });
    L.DomEvent.disableClickPropagation(btn);
    return btn;
  },
});
map.addControl(new HomeControl());

// ============================================================
//  МАРКЕРЫ
// ============================================================
const markersById = {}; // для фичи №2

graffitiData.forEach((g, i) => {
  const icon = L.divIcon({
    className: "graffiti-marker",
    html: `<div class="marker-inner" data-id="${g.id}" style="--c:${g.color}">${i + 1}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });

  const marker = L.marker([g.lat, g.lng], { icon })
    .addTo(map)
    .bindTooltip(g.title, {
      direction: "top",
      offset: [0, -18],
      className: "graffiti-tooltip",
    })
    .on("click", () => openModal(g));

  markersById[g.id] = marker;
});

// ============================================================
//  МОДАЛКА
// ============================================================
const modal      = document.getElementById("modal");
const modalImg   = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc  = document.getElementById("modal-desc");
const shareBtn   = document.getElementById("share-btn");

let activeId = null;

function openModal(g) {
  modalImg.src = g.image;
  modalImg.alt = g.title;
  modalTitle.textContent = g.title;
  modalDesc.textContent  = g.description;
  modal.classList.add("open");

  // ФИЧА №2: подсветка активного маркера
  clearActiveMarker();
  activeId = g.id;
  const el = markersById[g.id]?.getElement();
  if (el) el.querySelector(".marker-inner")?.classList.add("active");

  // ФИЧА №5: обновляем hash в адресной строке
  history.replaceState(null, "", `#id=${g.id}`);
}

function closeModal() {
  modal.classList.remove("open");
  clearActiveMarker();
  // ФИЧА №5: очищаем hash
  history.replaceState(null, "", location.pathname + location.search);
}

function clearActiveMarker() {
  document.querySelectorAll(".marker-inner.active").forEach(el => el.classList.remove("active"));
  activeId = null;
}

document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

// ============================================================
//  ФИЧА №4: Поделиться ссылкой на граффити
// ============================================================
shareBtn.addEventListener("click", async () => {
  if (!activeId) return;
  const g = graffitiData.find(x => x.id === activeId);
  const url = `${location.origin}${location.pathname}#id=${activeId}`;
  const shareData = { title: g.title, text: g.description.slice(0, 80) + "…", url };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(url);
      shareBtn.textContent = "✓ Скопировано";
      setTimeout(() => (shareBtn.textContent = "🔗 Поделиться"), 2000);
    }
  } catch (err) { /* пользователь отменил — молчим */ }
});

// ============================================================
//  ФИЧА №6: Свайп вниз для закрытия модалки (мобильные)
// ============================================================
(() => {
  const content = document.querySelector(".modal-content");
  if (!content) return;
  let startY = 0, currentY = 0, dragging = false;

  content.addEventListener("touchstart", (e) => {
    if (content.scrollTop > 0) return; // не мешаем скроллу содержимого
    startY = e.touches[0].clientY;
    currentY = startY;
    dragging = true;
  }, { passive: true });

  content.addEventListener("touchmove", (e) => {
    if (!dragging) return;
    currentY = e.touches[0].clientY;
    const dy = Math.max(0, currentY - startY);
    content.style.transform = `translateY(${dy}px)`;
    content.style.opacity = String(1 - dy / 400);
  }, { passive: true });

  content.addEventListener("touchend", () => {
    if (!dragging) return;
    dragging = false;
    const dy = currentY - startY;
    if (dy > 120) {
      content.style.transform = "";
      content.style.opacity = "";
      closeModal();
    } else {
      content.style.transform = "";
      content.style.opacity = "";
    }
  });
})();

// ============================================================
//  МЕНЮ-СПИСОК
// ============================================================
const menu        = document.getElementById("menu");
const list        = document.getElementById("graffiti-list");
const openMenuBtn = document.getElementById("open-menu-btn");

graffitiData.forEach((g) => {
  const li = document.createElement("li");
  li.innerHTML = `
    <img src="${g.image}" alt="${g.title}" loading="lazy">
    <div class="info">
      <div class="title">${g.title}</div>
      <div class="addr">${g.address || ""}</div>
    </div>
  `;
  li.addEventListener("click", () => {
    closeMenu();
    // ФИЧА №1: плавный подлёт к точке перед открытием модалки
    map.flyTo([g.lat, g.lng], 16, { duration: 1.2 });
    // открываем модалку после того, как карта долетит
    map.once("moveend", () => openModal(g));
  });
  list.appendChild(li);
});

function openMenu()  { menu.classList.add("open"); }
function closeMenu() { menu.classList.remove("open"); }

openMenuBtn.addEventListener("click", openMenu);
document.getElementById("menu-close").addEventListener("click", closeMenu);

// ============================================================
//  ФИЧА №5: Открытие граффити по прямой ссылке (#id=3)
// ============================================================
function openFromHash() {
  const m = location.hash.match(/#id=(\d+)/);
  if (!m) return;
  const id = Number(m[1]);
  const g = graffitiData.find(x => x.id === id);
  if (!g) return;
  map.setView([g.lat, g.lng], 16);
  openModal(g);
}

// ============================================================
//  ESC — закрыть всё
// ============================================================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); closeMenu(); }
});

// ============================================================
//  ЗАГРУЗОЧНЫЙ ЭКРАН
// ============================================================
map.whenReady(() => {
  document.getElementById("loader")?.classList.add("hidden");
  // проверяем hash после загрузки карты
  setTimeout(openFromHash, 100);
});
