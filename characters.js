const ink = "#10131b",
        yellow = "#ffcb22",
        red = "#f33c33",
        silver = "#bec7d1";
      const repeat = (n, fn) =>
        Array.from({ length: n }, (_, i) => fn(i)).join("");
      const rect = (x, y, w, h, c, r = 0, s = 4) =>
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="' +
        h +
        '" rx="' +
        r +
        '" fill="' +
        c +
        '" stroke-width="' +
        s +
        '"/>';
      const dot = (x, y, r, c, s = 4) =>
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        r +
        '" fill="' +
        c +
        '" stroke-width="' +
        s +
        '"/>';
      const path = (d, c = "none", s = 4) =>
        '<path d="' + d + '" fill="' + c + '" stroke-width="' + s + '"/>';
      const group = (x, y, k, art, angle = 0) =>
        '<g transform="translate(' +
        x +
        " " +
        y +
        ") rotate(" +
        angle +
        ") scale(" +
        k +
        ')">' +
        art +
        "</g>";
      const print = (x, y, t, size = 18, color = ink) =>
        '<text x="' +
        x +
        '" y="' +
        y +
        '" font-family="Arial,sans-serif" font-size="' +
        size +
        '" font-weight="900" text-anchor="middle" stroke="none" fill="' +
        color +
        '">' +
        t +
        "</text>";
      function head(c, emotion = "open") {
        const eyes =
          emotion === "smile"
            ? path("M-22 4q6-13 12 0M9 4q6-13 12 0", "none", 5)
            : emotion === "down"
              ? path("M-24 6l13-4m20 0 13 4", "none", 5)
              : rect(-18, -8, 9, 20, "#7ffaff", 5, 0) +
                rect(10, -8, 9, 20, "#7ffaff", 5, 0);
        return (
          path("M0-38V-59") +
          dot(0, -60, 9, red) +
          rect(-51, -39, 102, 79, c, 23, 5) +
          rect(-36, -25, 76, 50, ink, 14) +
          '<g class="eyes" stroke="#7ffaff">' +
          eyes +
          "</g>"
        );
      }
      const scarf =
        path(
          "M-32 0Q-6 10 30 0L33 13L19 16L32 52L13 55L3 19Q-13 21-33 14Z",
          red,
          3,
        ) + path("M14 45l14-3", "none", 2);
      function milo(mood = "open", pip = false, wear = false) {
        const c = pip ? "#79d6ca" : yellow;
        return (
          rect(-39, 96, 30, 72, c, 14) +
          rect(9, 96, 30, 72, c, 14) +
          rect(-36, 38, 72, 72, c, 16) +
          print(0, 83, pip ? "08" : "07", 21) +
          [-1, 1]
            .map(
              (dir) =>
                rect(dir * 36 - 10, 48, 20, 53, c, 10) +
                dot(dir * 22, 99, 13, "#ffe4af") +
                dot(dir * 24, 117, 15, c),
            )
            .join("") +
          (wear ? group(0, 35, 1, scarf) : "") +
          group(0, 0, 1, head(c, mood), mood === "down" ? 10 : 0)
        );
      }
      function gear(x, y, k, broken = false) {
        const color = broken ? "#a4aaab" : "#ffbb31";
        return group(
          x,
          y,
          k,
          repeat(10, (i) =>
            group(0, 0, 1, rect(-8, -48, 16, 20, color, 2, 3), i * 36),
          ) +
            dot(0, 0, 37, color, 3) +
            dot(0, 0, 18, broken ? "#777c85" : "#df8329", 3) +
            dot(0, 0, 11, cream, 3) +
            (broken ? path("M8-45L-4-31L7-26L0-13", "none", 4) : ""),
        );
      }
      const rust="#cb4537";
function bruno(mood = "alert") {
        const work = mood === "work",
          sad = mood === "sad",
          face = work ? "#f35742" : rust;
        const eyes =
          '<g class="eyes">' +
          [-16, 17]
            .map((x) => rect(x - 5, sad ? 2 : -6, 10, 14, "#ffb321", 5, 0))
            .join("") +
          "</g>";
        const skull =
          rect(-63, -17, 126, 38, "#858b90", 6) +
          rect(-52, -36, 104, 73, face, 14) +
          rect(-41, -21, 82, 39, ink, 10) +
          eyes +
          rect(-17, 24, 34, 6, ink, 2, 0) +
          (work
            ? path("M-52-23Q-49-72 0-72T52-23Z", yellow) +
              rect(-62, -30, 124, 13, yellow, 5) +
              rect(-10, -76, 20, 42, yellow, 6)
            : path("M-36-31l-7 6M-24-31l-6 6M34 23l-6 7", "none", 2));
        return (
          rect(-18, 27, 36, 26, silver) +
          rect(-64, 49, 128, 113, face, 12) +
          path("M-48 51L-32 102H31L47 51", "#383d47") +
          rect(-34, 78, 68, 72, "#303c50", 5) +
          print(0, 116, "42", 30, cream) +
          [-1, 1]
            .map((d) =>
              group(
                73 * d,
                75,
                1,
                rect(-21, 0, 42, 99, d === 1 && !work ? silver : face, 12) +
                  rect(
                    -25,
                    -20,
                    50,
                    45,
                    d === 1 && !work ? "#7595a8" : face,
                    13,
                  ) +
                  dot(0, 2, 8, "#bab6a6", 3) +
                  path("M-18 43h36m-36 12h36", "none", 3),
                -d * 9,
              ),
            )
            .join("") +
          group(sad ? -5 : 0, 0, 1, skull, sad ? -13 : 0)
        );
      }
      const pink = "#ff87ad",
        cream = "#fff3ce",
        aqua = "#86f6fa",
        plum = "#842b59";
      const layer = (name, art) => '<g class="' + name + '">' + art + "</g>";
      const stroke = (d, c, w) =>
        path(d, "none", w).replace("<path", '<path stroke="' + c + '"');
      function luna(headset = false) {
        const torso =
          rect(-19, 37, 38, 32, silver, 6) +
          [-1, 1]
            .map((d) =>
              group(
                d * 49,
                80,
                1,
                rect(-13, 0, 26, 96, pink, 12) +
                  dot(0, 0, 16, plum) +
                  dot(0, 0, 7, silver, 2),
                d * 6,
              ),
            )
            .join("") +
          rect(-44, 61, 88, 100, pink, 19) +
          path("M-31 63L0 82L31 63", cream, 3) +
          rect(-28, 89, 56, 26, cream, 4, 3) +
          print(0, 108, "03", 19);
        const happy = layer(
          "happy",
          layer(
            "eyes",
            [-24, 24].map((x) => rect(x - 5, -11, 10, 17, aqua, 5, 0)).join(""),
          ) + stroke("M-11 11 Q0 25 11 11", aqua, 4),
        );
        const sad = layer(
          "sad",
          stroke(
            "M-34 5 Q-26 7-17 0 M17 0 Q25 7 34 5 M-9 18 Q0 10 9 18",
            aqua,
            4,
          ) + layer("tear", path("M-30 8Q-41 21-30 21Q-20 21-30 8", aqua, 0)),
        );
        const face =
          path("M0-46V-63") +
          dot(0, -66, 8, yellow, 3) +
          rect(-72, -13, 144, 36, plum, 10) +
          rect(-62, -44, 124, 96, pink, 29) +
          rect(-50, -28, 100, 63, "#162337", 21, 3) +
          rect(-34, 40, 12, 4, plum, 2, 0) +
          rect(22, 40, 12, 4, plum, 2, 0) +
          happy +
          sad;
        const mic =
          path("M-66 2V-11Q-66-54-24-54H19Q68-54 68-8V5", "none", 6) +
          dot(65, 6, 14, plum) +
          path("M67 16Q70 43 32 35") +
          rect(21, 29, 18, 10, ink, 4);
        return (
          layer("body", torso) + layer("face", face + (headset ? mic : ""))
        );
      }
      