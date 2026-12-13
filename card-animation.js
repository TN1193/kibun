/*
  CARDページ

  撕封口
    ↓
  カードが出口から上に出る
    ↓
  パックが退場
    ↓
  カードを裏返す
*/

const $ = id => document.getElementById(id);

const stage = $("stage");
const pack = $("pack");
const card = $("revealCard");
const grip = $("grip");
const draw = $("draw");
const status = $("status");

let phase = "ready";
let progress = 0;
let dragging = null;
let lastId = null;

let tweenId = 0;
let tweenFrame = 0;

let soundEnabled = true;
let audioContext = null;
let lastNoise = 0;

const reduced = matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ==========================
   条件に合う場所
========================== */

function filteredSpots() {
  const mood = $("mood").value;
  const minutes = $("minutes").value;

  return spots.filter(spot => {
    const moodMatch =
      mood === "any" || spot.moods.includes(mood);

    const timeMatch =
      minutes === "any" ||
      (minutes === "over30"
        ? spot.minutes >= 30
        : spot.minutes <= Number(minutes));

    return moodMatch && timeMatch;
  });
}

function updateButton() {
  draw.disabled =
    phase === "opening" ||
    (phase === "ready" && !filteredSpots().length);

  if (phase === "ready") {
    status.textContent = filteredSpots().length
      ? ""
      : "条件に合う場所がありません。";
  }
}

/* ==========================
   ランダム抽選
========================== */


function pickSpot() {
  const all = filteredSpots();

  // 前回と同じ場所を避ける
  const fresh = all.filter(s => s.id !== lastId);
  const pool = fresh.length ? fresh : all;

  if (!pool.length) return null;

  // 距離によって抽選の重みを変える
  function getWeight(spot) {
    if (spot.minutes <= 5) return 100;
    if (spot.minutes <= 15) return 80;
    if (spot.minutes <= 30) return 50;
    if (spot.minutes <= 60) return 25;
    return 10;
  }

  const total = pool.reduce(
    (sum, spot) => sum + getWeight(spot), 0
  );

  let random = Math.random() * total;

  for (const spot of pool) {
    random -= getWeight(spot);

    if (random < 0) {
      return spot;
    }
  }

  return pool[pool.length - 1];
}


/* ==========================
   写真の表示
========================== */

function setPhoto(spot) {
  const photo = $("spot-photo");
  const icon = $("spot-icon");
  const note = $("photo-note");

  photo.onload = null;
  photo.onerror = null;

  photo.hidden = true;
  icon.hidden = false;
  note.hidden = false;

  if (spot.photo) {
    photo.onload = () => {
      photo.hidden = false;
      icon.hidden = true;
      note.hidden = true;
    };

    photo.onerror = () => {
      photo.hidden = true;
      icon.hidden = false;
      note.hidden = false;
    };

    photo.alt = spot.name + "の写真";
    photo.src = spot.photo;
  }
}

/* ==========================
   カード情報
========================== */

const regionColors = {
  "東区": "#284f91",
  "博多区": "#a74650",
  "中央区": "#68508f",
  "南区": "#a05a43",
  "城南区": "#59677f",
  "早良区": "#326f85",
  "西区": "#985475"
};

function showSpot(spot) {
  card.style.setProperty(
    "--region-color", regionColors[spot.ward] || "#41444e"
  );

  $("spot-area").textContent = [spot.ward, spot.area]
    .filter((value, index, array) => value && array.indexOf(value) === index)
    .join("・");

  const walkTime = spot.minutes >= 30
    ? "徒歩30分以上"
    : `徒歩約${spot.minutes}分`;

  $("spot-category").textContent = spot.category + "｜" + walkTime;
  $("spot-name").textContent = spot.name;

  $("spot-description").textContent =
    spot.description;

  $("spot-mission").textContent =
    spot.mission;

  $("spot-icon").textContent = spot.icon;

  $("spot-map").href =
    "map.html?spot=" + encodeURIComponent(spot.id);

  setPhoto(spot);
  resizeStage();
}

function resizeStage() {
  stage.style.minHeight =
    Math.max(
      phase === "done" ? 480 : 540,
      card.offsetHeight + 38
    ) + "px";
}

/* カードの位置・大きさ・角度 */

function pose(y, scale, angle = 0) {
  return (
    `translate(-50%, ${y}px) ` +
    `scale(${scale}) ` +
    `rotateY(${angle}deg)`
  );
}

/* ==========================
   金属封条の変形
========================== */

function setPull(value) {
  progress = Math.max(
    0,
    Math.min(1, value)
  );

  pack.style.setProperty("--pull", progress);

  const width = pack.offsetWidth;
  const x = 14 + width * progress;

  const lift =
    20 * Math.sin(Math.PI * progress) +
    10 * progress;

  const curl =
    14 * Math.sin(Math.PI * progress);

  const y = 31 - lift;
  const span = Math.max(1, x - 14);

  if (progress < .002) {
    for (const name of [
      "ribbon-body",
      "ribbon-shadow",
      "ribbon-fold",
      "ribbon-light"
    ]) {
      $(name).setAttribute("d", "");
    }
  } else {
    const shape =
      `M14 31 ` +
      `C${14 + span * .3} ${31 - 7 * progress},` +
      `${14 + span * .7} ${31 + curl},` +
      `${x} ${y} ` +
      `Q${x + 12} ${y + 12},` +
      `${x + 6} ${y + 30 - 8 * progress} ` +
      `C${14 + span * .68} ${66 + curl},` +
      `${14 + span * .25} 63,` +
      `14 62 Z`;

    $("ribbon-body").setAttribute("d", shape);
    $("ribbon-shadow").setAttribute("d", shape);

    $("ribbon-shadow").setAttribute(
      "transform", "translate(2 4)"
    );

    const cx = 14 + span * .68;

    $("ribbon-fold").setAttribute(
      "d",
      `M${cx - 18} ${31 + curl * .5} ` +
      `Q${cx + 18} ${y + 8},${cx + 6} 64 ` +
      `L${cx + 13} 60 ` +
      `Q${cx + 26} ${y + 8},` +
      `${cx - 18} ${31 + curl * .5} Z`
    );

    $("ribbon-light").setAttribute(
      "d",
      `M14 31 ` +
      `C${14 + span * .3} ${31 - 7 * progress},` +
      `${14 + span * .7} ${31 + curl},` +
      `${x} ${y}`
    );
  }

  grip.style.left =
    (-20 + width * progress) + "px";

  grip.style.top =
    (15 - lift * .5) + "px";

  grip.style.transform =
    `rotate(${-12 * progress}deg)`;

  $("tip").textContent = progress > .8
    ? "そのまま右へ。"
    : "つまみを右へ引いて開けよう。";
}

/* ==========================
   封条の移動
========================== */

function stopTween() {
  tweenId++;
  cancelAnimationFrame(tweenFrame);
}

function tweenPull(target, duration) {
  stopTween();

  const id = tweenId;
  const from = progress;
  const start = performance.now();

  return new Promise(resolve => {

    if (reduced) {
      setPull(target);
      resolve(true);
      return;
    }

    function tick(time) {
      if (id !== tweenId) {
        resolve(false);
        return;
      }

      const t = Math.min(
        1,
        (time - start) / Math.max(1, duration)
      );

      const v =
        from +
        (target - from) *
        (1 - Math.pow(1 - t, 3));

      if (v > progress) {
        ripSound();
      }

      setPull(v);

      if (t < 1) {
        tweenFrame = requestAnimationFrame(tick);
      } else {
        setPull(target);
        resolve(true);
      }
    }

    tweenFrame = requestAnimationFrame(tick);
  });
}

/* ==========================
   通常アニメーション
========================== */

async function animateTo(
  element,
  frames,
  time,
  easing = "ease-out"
) {
  const animation = element.animate(frames, {
    duration: reduced ? 1 : time,
    easing,
    fill: "forwards"
  });

  await animation.finished;

  /* 次のアニメーションにつなぐ */

  const end = frames[frames.length - 1];

  if (end.transform !== undefined) {
    element.style.transform = end.transform;
  }

  if (end.opacity !== undefined) {
    element.style.opacity = String(end.opacity);
  }

  animation.cancel();
}

/* ==========================
   操作を一時停止
========================== */

function lockInputs(locked) {
  ["mood", "minutes"].forEach(id => {
    $(id).disabled = locked;
  });

  $("conditions").style.pointerEvents =
    locked ? "none" : "";

  updateButton();
}

/* ==========================
   撕裂音效
========================== */

function startAudio() {
  if (!soundEnabled) return;

  try {
    audioContext ??= new (
      window.AudioContext ||
      window.webkitAudioContext
    )();

    audioContext.resume();
  } catch (e) {
    // 音が出ない環境でも使える
  }
}

function ripSound() {
  if (
    !soundEnabled ||
    !audioContext ||
    performance.now() - lastNoise < 45
  ) return;

  lastNoise = performance.now();

  const length = .04;
  const n = Math.floor(
    audioContext.sampleRate * length
  );

  const buffer = audioContext.createBuffer(
    1, n, audioContext.sampleRate
  );

  const data = buffer.getChannelData(0);

  for (let i = 0; i < n; i++) {
    data[i] =
      (Math.random() * 2 - 1) *
      (1 - i / n);
  }

  const source = audioContext.createBufferSource();
  const gain = audioContext.createGain();

  source.buffer = buffer;
  gain.gain.value = .045;

  source.connect(gain);
  gain.connect(audioContext.destination);

  source.start();
  source.stop(audioContext.currentTime + length);
}

/* ==========================
   カードパックを開ける
========================== */

async function openPack() {
  if (
    phase !== "ready" ||
    !filteredSpots().length
  ) return;

  startAudio();

  const spot = pickSpot();
  lastId = spot.id;
  showSpot(spot);

  phase = "opening";
  stage.dataset.state = "opening";
  dragging = null;

  pack.classList.remove("idle");
  lockInputs(true);

  status.textContent = "パックを開けています…";

  try {

    /* ① 封口を最後まで引く */

    await tweenPull(
      1,
      Math.max(70, 420 * (1 - progress))
    );

    /* ② 出口を開ける */

    pack.classList.add("opened");

    await animateTo(
      $("ribbon"),
      [
        {
          opacity: 1,
          transform:
            "translate(0,0) rotate(0deg)"
        },
        {
          opacity: 0,
          transform:
            "translate(35px,-43px) rotate(-13deg)"
        }
      ],
      190
    );

    /*
      ③ 出口の高さを取得する。
      カードの下半分は包装が隠す。
    */

    const mouth =
      pack.offsetTop +
      pack.querySelector(".pack-mouth").offsetTop;

    const initial = mouth + 12;
    const peek = mouth - 140;

    card.dataset.side = "back";

    card.style.transform =
      pose(initial, .54);

    card.style.opacity = "1";

    status.textContent = "カードが出てきます…";

    /* ④ カードが出口から出る */

    await Promise.all([

      animateTo(
        card,
        [
          {
            transform: pose(initial, .54),
            opacity: 1
          },
          {
            transform: pose(mouth - 48, .54),
            opacity: 1,
            offset: .5
          },
          {
            transform: pose(peek, .54),
            opacity: 1
          }
        ],
        830,
        "cubic-bezier(.24,.65,.2,1)"
      ),

      /* カードが出る時、袋が少し動く */

      animateTo(
        pack,
        [
          {
            transform:
              "translateX(-50%) rotate(-1.4deg)"
          },
          {
            transform:
              "translateX(-50%) translateY(3px) " +
              "rotate(.6deg)",
            offset: .5
          },
          {
            transform:
              "translateX(-50%) rotate(-1.4deg)"
          }
        ],
        830,
        "ease-in-out"
      )
    ]);

    /* ⑤ カードを残して包装が下がる */

    await Promise.all([

      animateTo(
        pack,
        [
          {
            transform:
              "translateX(-50%) rotate(-1.4deg)",
            opacity: 1
          },
          {
            transform:
              "translateX(-50%) translateY(130px) " +
              "rotate(8deg) scale(.85)",
            opacity: 0
          }
        ],
        420,
        "ease-in"
      ),

      animateTo(
        card,
        [
          {
            transform: pose(peek, .54),
            opacity: 1
          },
          {
            transform: pose(38, .72),
            opacity: 1
          }
        ],
        420,
        "ease-out"
      )
    ]);

    pack.style.visibility = "hidden";

    status.textContent = "カードをめくっています…";

    /* ⑥ 裏面から側面へ */

    await animateTo(
      card,
      [
        {
          transform: pose(38, .72, 0)
        },
        {
          transform: pose(13, .88, -89)
        }
      ],
      300,
      "ease-in"
    );

    /* ⑦ 正面へ切り替え */

    card.dataset.side = "front";

    await animateTo(
      card,
      [
        {
          transform: pose(13, .88, 89)
        },
        {
          transform: pose(15, 1.02, -5),
          offset: .84
        },
        {
          transform: pose(15, 1, 0)
        }
      ],
      420,
      "ease-out"
    );

    /* ⑧ 抽選完了 */

    phase = "done";
    stage.dataset.state = "done";

    card.style.transform = "";
    card.style.opacity = "";
    card.setAttribute("aria-hidden", "false");

    $("spot-map").tabIndex = 0;

    $("draw-label").textContent =
      "次のパックを用意する";

    status.textContent = "";

    lockInputs(false);
    resizeStage();

  } catch (error) {
    console.error(error);
    resetPack();
    status.textContent = "もう一度お試しください。";
  }
}

/* ==========================
   次のパックを用意する
========================== */

function resetPack() {
  stopTween();

  dragging = null;
  phase = "ready";
  stage.dataset.state = "ready";

  for (const element of [
    pack,
    $("ribbon"),
    card
  ]) {
    element.getAnimations().forEach(animation => {
      animation.cancel();
    });

    element.style.transform = "";
    element.style.opacity = "";
  }

  pack.classList.remove("opened");
  pack.classList.add("idle");
  pack.style.visibility = "";

  card.dataset.side = "back";
  card.setAttribute("aria-hidden", "true");

  $("spot-map").tabIndex = -1;

  setPull(0);

  $("draw-label").textContent = "パックを開ける";
  status.textContent = "";

  lockInputs(false);
  resizeStage();
}

/* ==========================
   ボタン操作
========================== */

draw.addEventListener("click", () => {
  if (phase === "done") {
    resetPack();
  } else if (phase === "ready") {
    openPack();
  }
});

/* ==========================
   手動ドラッグ
========================== */

grip.addEventListener("pointerdown", event => {
  if (
    phase !== "ready" ||
    (event.pointerType === "mouse" && event.button !== 0)
  ) return;

  startAudio();
  stopTween();
  pack.classList.remove("idle");

  dragging = {
    id: event.pointerId,
    x: event.clientX,
    from: progress
  };

  grip.setPointerCapture(event.pointerId);
  event.preventDefault();
});

grip.addEventListener("pointermove", event => {
  if (
    !dragging ||
    dragging.id !== event.pointerId ||
    phase !== "ready"
  ) return;

  const next = Math.max(
    0,
    Math.min(
      1,
      dragging.from +
      (event.clientX - dragging.x) / 195
    )
  );

  if (next > progress) ripSound();

  setPull(next);
});

/* 松手的最终位置决定是否开包 */

function finishDrag(event) {
  if (
    !dragging ||
    dragging.id !== event.pointerId
  ) return;

  const current = dragging;
  dragging = null;

  const final = Math.max(
    0,
    Math.min(
      1,
      current.from +
      (event.clientX - current.x) / 195
    )
  );

  if (grip.hasPointerCapture(event.pointerId)) {
    grip.releasePointerCapture(event.pointerId);
  }

  setPull(final);

  if (
    event.type === "pointerup" &&
    final >= .93
  ) {
    openPack();
  } else {
    tweenPull(0, 280).then(success => {
      if (success && phase === "ready") {
        pack.classList.add("idle");
      }
    });

    status.textContent = "最後まで引くと開きます。";
  }
}

grip.addEventListener("pointerup", finishDrag);
grip.addEventListener("pointercancel", finishDrag);

/* ドラッグが中断された場合 */

grip.addEventListener("lostpointercapture", () => {
  if (!dragging) return;

  dragging = null;

  tweenPull(0, 280).then(success => {
    if (success && phase === "ready") {
      pack.classList.add("idle");
    }
  });
});

/* キーボード操作 */

grip.addEventListener("keydown", event => {
  if (
    event.key === "Enter" ||
    event.key === " "
  ) {
    event.preventDefault();
    openPack();
  }
});

/* ==========================
   音声切替
========================== */

$("sound").addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  $("sound").textContent =
    soundEnabled ? "音：あり" : "音：なし";

  $("sound").setAttribute(
    "aria-pressed",
    String(soundEnabled)
  );
});

/* ==========================
   条件変更・画面サイズ
========================== */

["mood", "minutes"].forEach(id => {
  $(id).addEventListener("change", updateButton);
});

window.addEventListener("resize", () => {
  setPull(progress);
  resizeStage();
});

/* 初期状態 */

resetPack();