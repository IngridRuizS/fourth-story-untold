// This script loads after the comic. No network or additional packages required.
(() => {
  const chapter = Number(document.currentScript.dataset.chapter);
  const theme = new Audio(
    "audio/" + ["ink", "milo", "bruno", "luna", "frame"][chapter] + ".mp3",
  );
  theme.loop = true;
  const ending = chapter === 4 ? new Audio("audio/ending.mp3") : null;
  let music = theme;
  let waiting = false;
  const rain = new Audio("audio/rain.mp3");
  rain.loop = true;
  const fx = {};
  for (const file of ["choose", "page", "gear", "ding", "pencil", "close"])
    fx[file] = new Audio("audio/" + file + ".mp3");
  const params = new URLSearchParams(
    window.startSound ?? location.hash.slice(1),
  );
  let enabled =
    params.get("sound") === "on" || (chapter === 0 && !params.has("sound"));
  const box = document.createElement("div");
  box.id = "soundtrack";
  box.innerHTML =
    '<button type="button" id="toggleSound">♪ SOUND OFF</button><button type="button" id="mix" aria-expanded="false" aria-controls="levels" aria-label="Adjust volume">☰</button><div id="levels" hidden><label>Music<input id="music" type="range" min="0" max="100" value="48"></label><label>Effects<input id="effects" type="range" min="0" max="100" value="56"></label></div>';
  const style = document.createElement("style");
  style.textContent =
    "#soundtrack{display:flex;position:relative;align-items:center;gap:5px;margin-right:auto}#soundtrack button{font:400 clamp(15px,1.55cqw,22px) Bangers,sans-serif;padding:.29em .48em;border:2px solid;box-shadow:2px 2px;letter-spacing:.04em}#soundtrack [aria-pressed=true]{background:#ffda29}#levels{position:absolute;left:0;bottom:calc(100% + 10px);background:#fff8e3;padding:13px;border:3px solid;box-shadow:4px 4px;z-index:5;font:bold 15px Arial}#levels label{display:grid;gap:4px}#levels label+label{margin-top:10px}#levels input{accent-color:#c52d2e;width:160px}@media(max-width:760px){#soundtrack{position:static}footer{position:relative;flex-wrap:wrap}#levels{bottom:105%}footer .row{margin-left:auto}}";
  document.head.append(style);
  document.querySelector("#number").after(box);
  const get = (id) => box.querySelector("#" + id);
  const toggle = get("toggleSound"),
    levels = get("levels"),
    mix = get("mix");
  for (const key of ["music", "effects"])
    if (params.has(key)) get(key).value = params.get(key);
  function status() {
    if (waiting && enabled) {
      toggle.textContent =
        chapter === 0 && !document.getElementById("cover").hidden
          ? "♫ Tap anywhere for music"
          : "♫ Play music";
      toggle.setAttribute("aria-pressed", "false");
      return;
    }
    toggle.textContent = enabled ? "♪ SOUND ON" : "♪ SOUND OFF";
    toggle.setAttribute("aria-pressed", String(enabled));
  }
  function volumes() {
    music.volume =
      (get("music").value / 100) * (chapter === 3 && step === 2 ? 0.5 : 1);
    rain.volume = (get("effects").value / 100) * 0.43;
    for (const [key, sound] of Object.entries(fx))
      sound.volume =
        (get("effects").value / 100) * (key === "choose" ? 0.52 : 0.78);
  }
  function cue(key) {
    if (!enabled || document.hidden) return;
    const sound = fx[key];
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }
  function stop() {
    for (const sound of [music, rain, ...Object.values(fx)]) sound.pause();
  }
  function sync() {
    if (document.body.classList.contains("unopened")) return;
    status();
    volumes();

    if (!enabled || document.hidden) {
      stop();
      return;
    }
    if (chapter === 1 && step !== 2) rain.play().catch(() => {});
    else rain.pause();
    // Let the quiet in the elevator last until the reader moves on.
    if (music.ended || (chapter === 3 && step === 1)) music.pause();
    else
      music
        .play()
        .then(() => {
          waiting = false;
          status();
        })
        .catch((err) => {
          if (err.name === "NotAllowedError" && enabled && music.paused) {
            waiting = true;
            status();
          }
          if (err.name === "NotSupportedError") {
            enabled = false;
            stop();
            status();
            toggle.textContent = "CHECK AUDIO FOLDER";
          }
        });
  }
  function showMixer(open) {
    levels.hidden = !open;
    mix.setAttribute("aria-expanded", String(open));
  }
  mix.onclick = () => showMixer(levels.hidden);
  toggle.onclick = () => {
    if (waiting) {
      waiting = false;
      sync();
      return;
    }
    if (!enabled && music.ended) music.currentTime = 0;
    enabled = !enabled;
    sync();
    if (enabled) cue(chapter === 2 ? "gear" : "page");
  };
  box.oninput = volumes;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !levels.hidden) {
      showMixer(false);
      mix.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (box.contains(e.target)) return;

    showMixer(false);
    if (e.target.closest(".thought")) cue("choose");
  });
  // Retry inside a trusted user gesture if the browser declined autoplay.
  function unlock(event) {
    if (
      !enabled ||
      document.hidden ||
      !music.paused ||
      music.ended ||
      toggle.contains(event.target) ||
      (chapter === 3 && step === 1)
    )
      return;
    if (
      event.type === "keydown" &&
      (event.repeat ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        ["Escape", "Shift", "Tab", "Control", "Meta", "Alt"].includes(
          event.key,
        ))
    )
      return;
    if (
      event.type === "pointerdown" &&
      (event.pointerType !== "mouse" || event.button !== 0)
    )
      return;
    if (event.type === "pointerup" && event.pointerType === "mouse") return;
    sync();
  }
  for (const name of [
    "pointerdown",
    "pointerup",
    "touchend",
    "keydown",
    "click",
  ])
    document.addEventListener(name, unlock, { capture: true, passive: true });
  let last = step;
  window.comicAudio = {
    begin() {
      enabled = true;
      sync();
    },
    play: cue,
    start() {
      waiting = false;
      if (enabled) sync();
      cue("page");
    },
    close() {
      cue("close");
      if (!ending) return;
      theme.pause();
      music = ending;
      music.currentTime = 0;
      sync();
    },
    open() {
      music.pause();
      music = theme;
      sync();
    },
    write() {
      if (enabled && fx.pencil.paused) {
        if (fx.pencil.ended) fx.pencil.currentTime = 0;
        fx.pencil.play().catch(() => {});
      }
      clearTimeout(this.timer);
      this.timer = setTimeout(() => fx.pencil.pause(), 210);
    },
    quiet() {
      fx.pencil.pause();
    },
  };

  new MutationObserver(() => {
    if (chapter === 4 || step === last) return;
    last = step;
    sync();
    if (chapter === 3 && step > 0) cue("ding");
    else if (chapter === 2 && (step === 1 || step === 3)) cue("gear");
    else cue("page");
  }).observe(document.querySelector("#page"), { childList: true });
  const audioSettings = () =>
    enabled
      ? "#sound=on&music=" +
        get("music").value +
        "&effects=" +
        get("effects").value
      : "#sound=off";
  // Forward only choice indices, so offline chapters work across separate file origins.
  window.chapterSound = () => {
    let hash = audioSettings();
    if (chapter >= 1 && chapter <= 3) {
      for (let i = 1; i < chapter; i++) {
        let number = params.get("pick" + i);
        if (number !== null && /^[0-3]$/.test(number))
          hash += "&pick" + i + "=" + number;
      }
      const current = chapter === 3 ? choice : answers.thought;
      if (Number.isInteger(current)) hash += "&pick" + chapter + "=" + current;
    }
    return hash;
  };
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
})();
