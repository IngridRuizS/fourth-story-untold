const firstThoughts = [
  [
    "He’s being selfish.",
    "Maybe someone’s about to get on.",
    "Can’t he hold the bag?",
    "Something about this feels off.",
  ],
  [
    "He’s taking it out on the clerk.",
    "He’s holding up the line.",
    "He might have a point.",
    "Maybe the new gear won’t fit.",
  ],
  [
    "She’s being disrespectful.",
    "She doesn’t care.",
    "She’s trying to stay professional.",
    "Something feels wrong.",
  ],
];
const $ = (id) => document.getElementById(id),
  page = $("page"),
  copy = $("copy"),
  buttons = $("buttons"),
  overlay = $("overlay");
const params = new URLSearchParams(window.startSound ?? location.hash.slice(1));
const names = ["Milo", "Bruno", "Luna"];
const glimpses = [
  "He kept a seat empty.",
  "He argued with a clerk.",
  "She smiled at an upset customer.",
];
const context = [
  "He was keeping a promise to his little brother, Pip. Even after losing him, Milo still saved him a seat.",
  "His model number kept him from buying a part that fit. He had helped build the very shop that turned him away.",
  "Her job required that smile. When her shift ended, she could finally let it drop.",
];
let step = 0;
const phases = ["start", "reveal", "write", "finish", "closed"];
const labels = ["One thing people see", "What I want them to know"];
let words = ["", ""];
const selected = names.map(
  (_, i) => {const pick=params.get("pick"+(i+1));return /^[0-3]$/.test(pick)?firstThoughts[i][pick]:null;},
);
function portrait(i, body) {
  return (
    '<svg x="' +
    i * 360 +
    '" width="360" height="275" viewBox="0 0 360 275"><g class="portrait">' +
    body +
    "</g></svg>"
  );
}
function art() {
  const bus =
    rect(0, 0, 361, 275, "#64afc9", 0, 0) +
    rect(14, -8, 332, 172, "#215288", 17) +
    rect(173, -9, 14, 172, silver) +
    repeat(2, (i) => rect(3 + i * 179, 151, 175, 143, "#2d7cb1", 17)) +
    layer(
      "old",
      group(
        271,
        220,
        1,
        rect(-49, -24, 98, 64, "#a45f32", 8) +
          rect(-51, -28, 102, 33, "#ce8844", 9) +
          rect(-10, -4, 20, 20, yellow),
      ),
    ) +
    layer("context", group(271, 156, 0.94, milo("smile", true, true))) +
    group(112, 129, 1.3, milo());
  const shop =
    rect(0, 0, 360, 275, "#f7bc76", 0, 0) +
    layer("old", group(182, 120, 1.42, bruno()) + gear(296, 220, 0.8, true)) +
    layer(
      "context",
      rect(-8, 41, 381, 27, "#9c5437") +
        rect(44, 68, 21, 215, "#9c5437") +
        group(171, 169, 1.2, bruno("work")) +
        stroke("M258 260L302 208L293 60", ink, 32) +
        stroke("M258 260L302 208L293 60", "#f35742", 22) +
        dot(302, 208, 17, silver) +
        rect(272, 45, 42, 36, "#f35742", 9) +
        path("M286 48v15m13-15v15", "none", 3),
    );
  const lift =
    rect(0, 0, 360, 275, "#a5d9ca", 0, 0) +
    layer(
      "old",
      group(
        179,
        124,
        1.26,
        luna(true).replace(/<g class="sad">/, '<g opacity="0">'),
      ),
    ) +
    layer(
      "context",
      rect(0, 0, 360, 275, "#93a9c3", 0, 0) +
        path("M180 0V275") +
        rect(18, 29, 56, 35, ink, 4) +
        print(46, 53, "▼ 01", 16, yellow) +
        group(
          180,
          142,
          1.26,
          luna().replace('<g class="happy">', '<g opacity="0">'),
          6,
        ),
    );
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 275" role="img" aria-label="Milo on the bus, Bruno in the parts shop, and Luna at work." stroke="#10131b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><defs><pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#201b35" stroke="none" opacity=".16"/></pattern></defs>' +
    portrait(0, bus) +
    portrait(1, shop) +
    portrait(2, lift) +
    path("M360 0V275M720 0V275", "none", 6) +
    rect(0, 0, 1080, 275, "url(#grain)", 0, 0) +
    "</svg>"
  );
}
$("art").innerHTML = art();
function addButton(id, t, fn, primary = false) {
  const b = document.createElement("button");
  b.id = id;
  b.textContent = t;
  b.onclick = fn;
  if (primary) b.className = "primary";
  buttons.append(b);
}
function back() {
  addButton("back", "← Back", () => go(step - 1));
}
function next(t) {
  addButton("next", t, () => go(step + 1), true);
}
function draw() {
  page.dataset.phase = phases[step];
  buttons.replaceChildren();
  $("status").textContent = "";
  copy.classList.remove("show");
  void copy.offsetWidth;
  copy.classList.add("show");
  if (step <= 1) {
    overlay.innerHTML = names
      .map(
        (name, i) =>
          "<article><strong>" +
          name +
          "</strong><p>" +
          (step ? context[i] : glimpses[i]) +
          "</p>" +
          (!step && selected[i]
            ? '<p class="thought">You thought, “' + selected[i] + "”</p>"
            : "") +
          "</article>",
      )
      .join("");
    $("art")
      .querySelector("svg")
      .setAttribute(
        "aria-label",
        step
          ? "Milo with Pip, Bruno lifting the shop beam, and Luna alone in the elevator."
          : "Milo on the bus, Bruno in the parts shop, and Luna at work.",
      );
  }
  if (step === 0) {
    copy.innerHTML =
      '<p class="copyline">Each of those moments really happened.</p><h2>If the story ended there, who would you think they were?</h2>';
    next("Widen the frame →");
  } else if (step === 1) {
    copy.innerHTML =
      "<h2>Who gets to decide which detail defines you?</h2><p>Someone can know you for years and still reduce you to one mistake. Even sympathy can get in the way. If all you see is Bruno’s broken hand, you miss what he built with it.</p>" +
      "<details><summary>How this connects to The Vision and The Danger of a Single Story</summary>" +
      "<p><i>The Vision</i> · Wanda knows Vision can love and suffer. During an argument, she uses what he’s made of to dismiss what he feels. That’s how othering can happen even between people who know each other well. (King et al., issue 7)</p>" +
      "<p><i>The Danger of a Single Story</i> · Adichie knew Fide’s family was poor. Her pity left so little room for any other story that a basket his brother made surprised her. What would we miss about Bruno if we remembered him only as someone who needed help?</p>" +
      "<p>Viv gets to describe herself in her own words in the final issue of <i>The Vision</i>. What would you choose to say about yourself if you didn’t have to prove you belonged?</p></details>";
    back();
    next("Write the fourth story →");
  } else if (step === 2) {
    copy.innerHTML =
      "<h2>What would someone miss if they knew just one thing about you?</h2><p>Think of a label, a moment, or a part of your identity. It can even be something you’re proud of.</p>" +
      '<label for="detail">What might they notice first?</label><input type="text" id="detail" maxlength="120" autocomplete="off" spellcheck="false" placeholder="People see me as…">' +
      '<label for="entry">What would you add, in your own words?</label><textarea id="entry" maxlength="600" spellcheck="false" autocomplete="off" placeholder="What they might not see is…"></textarea>' +
      '<p class="privacy">Both prompts are optional. Your writing stays on this page unless you download a copy.</p>';
    ["detail", "entry"].forEach((id, i) => {
      const field = $(id);
      field.value = words[i];
      field.oninput = () => {
        words[i] = field.value;
        comicAudio.write();
      };
    });
    back();
    addButton("skip", "Skip writing", () => {
      words = ["", ""];
      go(3);
    });
    next("See my story →");
  } else if (step === 3) {
    const wrote = words.some((s) => s.trim());
    copy.innerHTML =
      '<span class="tag">The Fourth Story</span>' +
      (wrote
        ? '<div id="myText" tabindex="0"></div>'
        : "<h2>What part of your story would you want someone to ask about?</h2>") +
      '<p class="last">Every panel tells a story. Every border hides another.</p>';
    if (wrote) {
      words.forEach((value, i) => {
        if (!value.trim()) return;
        const row = document.createElement("div"),
          label = document.createElement("b");
        label.textContent = labels[i];
        row.append(label, document.createTextNode(value.trim()));
        $("myText").append(row);
      });
      addButton("save", "Keep my story ↓", save);
    }
    addButton("edit", wrote ? "Edit" : "Write my story", () => go(2));
    addButton("closeBook", "Close the book", () => go(4), true);
  } else {
    words = ["", ""];
    overlay.replaceChildren();
    copy.innerHTML = `
      <div class="sky" aria-hidden="true"></div>
      <h2>The Fourth Story</h2>
      <p>Who have you only seen in one panel?</p>
      <blockquote>
        <div>“Twenty years from now you will be more disappointed by the things that you didn’t do than by the ones you did do. …</div>
        <div class="lastWords"><span>Explore.</span> <span>Dream.</span> <span>Discover.”</span></div>
        <cite>— Unknown, <i>Minecraft</i> end credits</cite>
      </blockquote>`;
    const sky = copy.querySelector(".sky");
    for (let i = 0; i < 84; i++) {
      const star = document.createElement("i");
      const edge = i % 2 ? "left" : "right";
      star.style[edge] = (i % 5 ? 2 + Math.random()*6 : 10 + Math.random()*36) + "%";
      star.style.top = (i % 5 ? 3 + Math.random()*94 : (i%2 ? 93 : 3) + Math.random()*4) + "%";
      star.style.animationDuration = (2.3 + Math.random()*4) + "s";
      star.style.animationDelay = (-Math.random()*6) + "s";
      sky.append(star);
    }
    addButton("works","Works Cited",() => $("sources").showModal());
    $("works").setAttribute("aria-haspopup","dialog");
    addButton(
      "startOver",
      "Return to the beginning ↻",
      () => {
        location.href = "index.html" + window.chapterSound();
      },
      true,
    );
  }
}
function go(n) {
  comicAudio.quiet();
  if (n === 4) comicAudio.close();
  else comicAudio.play("page");
  step = n;
  draw();
  copy.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
window.addEventListener("pagehide", () => {
  words = ["", ""];
  copy.replaceChildren();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    comicAudio.open();
    step = 0;
    draw();
  }
});
draw();
async function save() {
  try {
    const snapshot = words.map((t) => t.trim());
    await document.fonts.ready;
    const img = new Image(),
      svg = art().replaceAll('class="old"', 'opacity="0"');
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    img.src = url;
    await img.decode();
    URL.revokeObjectURL(url);
    const canvas = document.createElement("canvas"),
      ctx = canvas.getContext("2d");
    canvas.width = 1400;
    let y = 590;
    const lines = [];
    snapshot.forEach((value, i) => {
      if (!value) return;
      lines.push([labels[i], y, true]);
      y += 64;
      const paras = value.replace(/\n{3,}/g, "\n\n").split(/\r?\n/);
      ctx.font = "46px Kalam, sans-serif";
      for (const paragraph of paras) {
        let line = "";
        for (const word of paragraph.split(/\s+/u)) {
          if (line && ctx.measureText(line + " " + word).width > 1160) {
            lines.push([line, y]);
            y += 62;
            line = "";
          }
          if (line) line += " ";
          for (const ch of word) {
            if (ctx.measureText(line + ch).width > 1160) {
              lines.push([line, y]);
              y += 62;
              line = "";
            }
            line += ch;
          }
        }
        lines.push([line, y]);
        y += 62;
      }
      y += 42;
    });
    canvas.height = y + 118;
    ctx.fillStyle = "#fff5d7";
    ctx.fillRect(0, 0, 1400, canvas.height);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 8;
    ctx.strokeRect(30, 30, 1340, canvas.height - 60);
    ctx.fillStyle = ink;
    ctx.font = "86px Bangers,sans-serif";
    ctx.fillText("THE FOURTH STORY", 90, 133);
    ctx.drawImage(img, 90, 175, 1220, 311);
    ctx.strokeRect(90, 175, 1220, 311);
    for (const [t, lineY, heading] of lines) {
      ctx.font = heading ? "50px Bangers,sans-serif" : "46px Kalam,sans-serif";
      ctx.fillStyle = heading ? "#aa2828" : "#19293d";
      ctx.fillText(t, 100, lineY);
    }
    ctx.font = "41px Bangers,sans-serif";
    ctx.fillStyle = ink;
    ctx.fillText(
      "Every panel tells a story. Every border hides another.",
      100,
      y + 25,
    );
    canvas.toBlob((blob) => {
      if (!blob) {
        $("status").textContent =
          "Could not create the image. Try a shorter story.";
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "My-Fourth-Story.png";
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      $("status").textContent =
        "Your illustrated story is ready. Check your downloads.";
    }, "image/png");
  } catch {
    $("status").textContent =
      "The image could not be saved. Your writing is still here.";
  }
}
