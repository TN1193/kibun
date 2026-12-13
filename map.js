
/*
  地図ページ

  CARDから ?spot=〇〇 を受け取り、
  抽選した場所を自動選択します。
*/

const mapList = document.getElementById("spot-list");
const mapFrame = document.getElementById("map-frame");
const mapTitle = document.getElementById("map-current");
const mapOpen = document.getElementById("map-open");
const filters = document.getElementById("category-buttons");
const count = document.getElementById("place-count");

const requestedId =
  new URLSearchParams(location.search).get("spot");

let currentCategory = "すべて";

let selectedId = spots.some(s => s.id === requestedId)
  ? requestedId
  : spots[0]?.id;

/* 場所を選んだ時 */

function selectPlace(spot) {
  selectedId = spot.id;

  mapTitle.textContent = spot.name;

  mapOpen.href = placeMapUrl(spot);

  mapFrame.src =
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(spot.name + " " + spot.address) +
    "&output=embed";

  mapFrame.title = spot.name + "の地図";

  document.querySelectorAll(".spot-row").forEach(button => {
    const selected = button.dataset.id === spot.id;

    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

/* 場所一覧を作る */

function renderPlaces() {
  const shown = spots.filter(spot =>
    currentCategory === "すべて" ||
    spot.category === currentCategory
  );

  count.textContent = shown.length + "か所";

  mapList.replaceChildren();

  for (const spot of shown) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "spot-row";
    button.dataset.id = spot.id;

    const icon = document.createElement("span");
    icon.className = "spot-row-icon";
    icon.textContent = spot.icon;

    const info = document.createElement("span");
    info.className = "spot-row-text";

    const area = document.createElement("small");
    area.textContent = spot.area + "・" + spot.category;

    const name = document.createElement("strong");
    name.textContent = spot.name;

    info.append(area, name);

    button.append(
      icon,
      info,
      document.createTextNode("→")
    );

    button.addEventListener("click", () => {
      selectPlace(spot);
    });

    mapList.append(button);
  }

  const selected =
    shown.find(spot => spot.id === selectedId) ||
    shown[0];

  if (selected) {
    selectPlace(selected);
  }
}

/* カテゴリーボタンを作る */

const categories = [
  "すべて",
  ...new Set(spots.map(spot => spot.category))
];

for (const category of categories) {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = category;

  button.classList.toggle(
    "active",
    category === currentCategory
  );

  button.addEventListener("click", () => {
    currentCategory = category;

    for (const item of filters.querySelectorAll("button")) {
      item.classList.toggle("active", item === button);
    }

    renderPlaces();
  });

  filters.append(button);
}

/* 初期表示 */

renderPlaces();
