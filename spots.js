
/*
  九産大周辺のスポット
  徒歩時間は仮の数値です。

  写真追加例：
  photo: "images/museum.jpg"
*/

const spots = [
  {
    id: "museum",
    ward: "東区",
    name: "九州産業大学美術館",
    area: "松香台",
    category: "文化",
    address: "福岡市東区松香台 九州産業大学美術館",
    description: "いつもと違う作品を見てみよう。",
    mission: "気になる作品を一つ見つけよう。",
    moods: ["relax", "focus"],
    minutes: 3,
    icon: "🎨",
    photo: ""
  },
  {
    id: "library",
    ward: "東区",
    name: "九州産業大学図書館",
    area: "松香台",
    category: "屋内",
    address: "福岡市東区松香台 九州産業大学図書館",
    description: "ふだん見ない本棚をのぞいてみよう。",
    mission: "知らないジャンルの本を探そう。",
    moods: ["relax", "focus"],
    minutes: 4,
    icon: "📚",
    photo: ""
  },
  {
    id: "park",
    ward: "東区",
    name: "向の山公園",
    area: "香住ヶ丘",
    category: "公園",
    address: "福岡市東区香住ヶ丘 向の山公園",
    description: "緑のある場所で、少しひと休み。",
    mission: "気になる植物を見つけよう。",
    moods: ["relax", "energy"],
    minutes: 15,
    icon: "🌳",
    photo: ""
  },
  {
    id: "kasumi",
    ward: "東区",
    name: "香住ヶ丘公園",
    area: "香住ヶ丘",
    category: "公園",
    address: "福岡市東区香住ヶ丘 香住ヶ丘公園",
    description: "いつもと違う道を歩いてみよう。",
    mission: "帰り道を少し変えてみよう。",
    moods: ["relax", "energy"],
    minutes: 20,
    icon: "🍃",
    photo: ""
  },
  {
    id: "coast",
    ward: "東区",
    name: "香住ヶ丘海岸緑地",
    area: "香住ヶ丘",
    category: "海辺",
    address: "福岡市東区香住ヶ丘 香住ヶ丘海岸緑地",
    description: "海を眺めて、気分を変えてみよう。",
    mission: "好きな景色を一枚撮ってみよう。",
    moods: ["relax", "energy"],
    minutes: 35,
    icon: "🌊",
    photo: ""
  },
  {
    id: "shrine",
    ward: "東区",
    name: "香椎宮",
    area: "香椎",
    category: "散歩",
    address: "福岡市東区香椎 香椎宮",
    description: "木々に囲まれた道を歩いてみよう。",
    mission: "気に入った景色を一つ探そう。",
    moods: ["focus", "energy"],
    minutes: 45,
    icon: "⛩️",
    photo: ""
  }
];

/* Google マップで場所を検索するURL */

function placeMapUrl(spot) {
  return "https://www.google.com/maps/search/?api=1&query="
    + encodeURIComponent(spot.name + " " + spot.address);
}

/* 学外スポットの追加 */

spots.push(
  {
    id: "tonoharu_park",
    ward: "東区",
    name: "唐原東公園",
    area: "唐原",
    category: "公園",
    address: "福岡市東区唐原 唐原東公園",
    description: "身近な公園で、少し休憩しよう。",
    mission: "空を見上げてみよう。",
    moods: ["relax", "energy"],
    minutes: 15,
    icon: "🌳",
    photo: ""
  },
  {
    id: "biwabashi",
    ward: "東区",
    name: "琵琶橋公園",
    area: "唐原",
    category: "公園",
    address: "福岡市東区唐原 琵琶橋公園",
    description: "いつもと違う場所でひと休み。",
    mission: "ゆっくり周りを眺めてみよう。",
    moods: ["relax", "focus"],
    minutes: 20,
    icon: "🍃",
    photo: ""
  },
  {
    id: "kasumi_west",
    ward: "東区",
    name: "香住ヶ丘西公園",
    area: "香住ヶ丘",
    category: "公園",
    address: "福岡市東区香住ヶ丘 香住ヶ丘西公園",
    description: "緑を感じながらのんびり過ごそう。",
    mission: "季節を感じるものを探そう。",
    moods: ["relax", "energy"],
    minutes: 20,
    icon: "🌿",
    photo: ""
  },
  {
    id: "kashii_station",
    ward: "東区",
    name: "香椎駅周辺",
    area: "香椎",
    category: "散歩",
    address: "福岡市東区香椎駅前 JR香椎駅",
    description: "駅の周りを気ままに歩いてみよう。",
    mission: "気になるお店を一つ見つけよう。",
    moods: ["energy"],
    minutes: 25,
    icon: "🚶",
    photo: ""
  },
  {
    id: "wajiro",
    ward: "東区",
    name: "和白干潟",
    area: "和白",
    category: "海辺",
    address: "福岡市東区和白4丁目 海の広場",
    description: "潮の満ち引きと自然の風景を楽しもう。",
    mission: "水辺にいる鳥を探してみよう。",
    moods: ["relax", "focus"],
    minutes: 30,
    icon: "🕊️",
    photo: ""
  },
  {
    id: "kashii_sando",
    ward: "東区",
    name: "香椎宮参道",
    area: "香椎",
    category: "散歩",
    address: "福岡市東区香椎 香椎宮参道",
    description: "クスノキの並木道を歩いてみよう。",
    mission: "木漏れ日を探してみよう。",
    moods: ["relax", "focus"],
    minutes: 35,
    icon: "🌳",
    photo: ""
  },
  {
    id: "kashii_walk",
    ward: "東区",
    name: "香椎海岸遊歩道",
    area: "香椎",
    category: "海辺",
    address: "福岡市東区香椎 香椎海岸遊歩道",
    description: "海風を感じながら散歩しよう。",
    mission: "海の向こうの景色を眺めよう。",
    moods: ["relax", "energy"],
    minutes: 35,
    icon: "🌊",
    photo: ""
  },
  {
    id: "kashiihama",
    ward: "東区",
    name: "香椎浜北公園",
    area: "香椎浜",
    category: "公園",
    address: "福岡市東区香椎浜3丁目 香椎浜北公園",
    description: "海の近くでゆったりと過ごそう。",
    mission: "海に浮かぶ鳥居を探してみよう。",
    moods: ["relax", "energy"],
    minutes: 45,
    icon: "🌅",
    photo: ""
  },
  {
    id: "island_park",
    ward: "東区",
    name: "アイランドシティ中央公園",
    area: "香椎照葉",
    category: "公園",
    address: "福岡市東区香椎照葉 アイランドシティ中央公園",
    description: "広い公園で自然を感じよう。",
    mission: "お気に入りの休憩場所を探そう。",
    moods: ["relax", "energy"],
    minutes: 50,
    icon: "🌱",
    photo: ""
  },
  {
    id: "habataki",
    ward: "東区",
    name: "アイランドシティはばたき公園",
    area: "香椎照葉",
    category: "公園",
    address: "福岡市東区香椎照葉7丁目",
    description: "水辺の自然や野鳥を観察しよう。",
    mission: "鳥の声に耳を傾けてみよう。",
    moods: ["relax", "focus"],
    minutes: 60,
    icon: "🦆",
    photo: ""
  },
  {
    id: "najima_bridge",
    ward: "東区",
    name: "名島橋",
    area: "名島",
    category: "散歩",
    address: "福岡市東区名島 名島橋",
    description: "川の流れを眺めながら歩こう。",
    mission: "水面に映る景色を探そう。",
    moods: ["relax", "focus"],
    minutes: 65,
    icon: "🌉",
    photo: ""
  },
  {
    id: "najima_coast",
    ward: "東区",
    name: "名島海岸",
    area: "名島",
    category: "海辺",
    address: "福岡市東区名島 名島海岸",
    description: "海辺で静かな時間を過ごそう。",
    mission: "波の音を聞いてみよう。",
    moods: ["relax", "focus"],
    minutes: 65,
    icon: "🌊",
    photo: ""
  },
  {
    id: "mitoma",
    ward: "東区",
    name: "三苫海岸",
    area: "三苫",
    category: "海辺",
    address: "福岡市東区三苫 三苫海岸",
    description: "広い海を眺めて気分を変えよう。",
    mission: "海と空の写真を撮ってみよう。",
    moods: ["relax", "energy"],
    minutes: 75,
    icon: "🏖️",
    photo: ""
  },
  {
    id: "nata",
    ward: "東区",
    name: "奈多海岸",
    area: "奈多",
    category: "海辺",
    address: "福岡市東区奈多 奈多海岸",
    description: "砂浜と海の景色を楽しもう。",
    mission: "波の動きをゆっくり眺めよう。",
    moods: ["relax", "energy"],
    minutes: 85,
    icon: "🐚",
    photo: ""
  },
  {
    id: "hakozaki",
    ward: "東区",
    name: "筥崎宮",
    area: "箱崎",
    category: "散歩",
    address: "福岡市東区箱崎 筥崎宮",
    description: "歴史を感じながら境内を歩こう。",
    mission: "建物の細かな模様を見つけよう。",
    moods: ["relax", "focus"],
    minutes: 100,
    icon: "⛩️",
    photo: ""
  },
  {
    id: "uminonakamichi",
    ward: "東区",
    name: "海の中道海浜公園",
    area: "西戸崎",
    category: "公園",
    address: "福岡市東区西戸崎 海の中道海浜公園",
    description: "花や緑に囲まれた一日を楽しもう。",
    mission: "好きな色の花を探してみよう。",
    moods: ["relax", "energy"],
    minutes: 150,
    icon: "🌷",
    photo: ""
  },
  {
    id: "kinin",
    ward: "東区",
    name: "金印公園",
    area: "志賀島",
    category: "公園",
    address: "福岡市東区志賀島 金印公園",
    description: "海の景色と歴史を楽しもう。",
    mission: "展望場所から海を眺めてみよう。",
    moods: ["relax", "focus"],
    minutes: 240,
    icon: "🏞️",
    photo: ""
  },
  {
    id: "shikanoshima",
    ward: "東区",
    name: "志賀島海水浴場",
    area: "志賀島",
    category: "海辺",
    address: "福岡市東区志賀島 志賀島海水浴場",
    description: "少し遠くの海へ出かけてみよう。",
    mission: "いつもと違う海の景色を楽しもう。",
    moods: ["relax", "energy"],
    minutes: 220,
    icon: "🌊",
    photo: ""
  },

  /* 少し遠くのスポット */

  {
    id: "kayoicho",
    ward: "粕屋町",
    name: "駕与丁公園",
    area: "駕与丁",
    category: "公園",
    address: "福岡県糟屋郡粕屋町駕与丁3丁目2-1",
    description: "池の周りを歩きながら自然を楽しもう。",
    mission: "公園の風車を見つけよう。",
    moods: ["relax", "energy"],
    minutes: 150,
    icon: "🌳",
    photo: "images/kayoicho.jpg"
  },
  {
    id: "dazaifu",
    ward: "太宰府市",
    name: "太宰府天満宮",
    area: "太宰府",
    category: "散歩",
    address: "福岡県太宰府市宰府 太宰府天満宮",
    description: "歴史のある街で、いつもと違う時間を過ごそう。",
    mission: "気になる建物や風景を探そう。",
    moods: ["focus", "energy"],
    minutes: 300,
    icon: "⛩️",
    photo: "images/dazaifu.jpg"
  },
  {
    id: "futamigaura",
    ward: "糸島市",
    name: "桜井二見ヶ浦",
    area: "志摩桜井",
    category: "海辺",
    address: "福岡県糸島市志摩桜井 桜井二見ヶ浦",
    description: "海と空が広がる景色を楽しもう。",
    mission: "夫婦岩を眺めながらひと休みしよう。",
    moods: ["relax", "energy"],
    minutes: 480,
    icon: "🌊",
    photo: ""
  }
);
spots.push({
  id: "aitaka",
  ward: "東区",
  name: "あいたか橋",
  area: "香住ヶ丘",
  category: "散歩",
  address: "福岡市東区香住ヶ丘7丁目",
  description: "海の上を歩きながら、街の景色を楽しもう。",
  mission: "水面に映る街の明かりを眺めてみよう。",
  moods: ["relax", "energy"],
  minutes: 30,
  icon: "🌉",
  photo: ""
});/* 写真の設定 */

const spotPhotos = {
  wajiro: "wajiro.jpg",
  kashii_sando: "kashii_sando.jpg",
  najima_bridge: "img1540.jpg",
  dazaifu: "dazaifu.jpg",
  kayoicho: "kayoicho.jpg",
  nata: "nata.jpg",
  kashii_walk: "香椎海岸遊歩道.jpg",
  island_park: "アイランドシティ中央公園.jpg"
};

spots.forEach(spot => {
  if (spotPhotos[spot.id]) {
    spot.photo = "images/" + spotPhotos[spot.id];
  }
});