(function () {
  var $ = function (s) {
      return document.querySelector(s);
    },
    $$ = function (s) {
      return [].slice.call(document.querySelectorAll(s));
    };
  var IM = [
    ["Sleeping on the wall", "A man asleep on a stone wall in front of orange flowering trees", "Out and about", "assets/ph-01.jpg", 1.25],
    ["Dried sunflower", "A drooping, dried sunflower among dark green leaves", "Out and about", "assets/ph-02.jpg", 1],
    ["Locomotive 5830", "An orange and blue locomotive at a station platform", "Out and about", "assets/ph-03.jpg", 0.75],
    ["Glasses on the fence", "A pair of glasses in a zip bag pinned to a wooden fence", "Out and about", "assets/ph-04.jpg", 1.333],
    ["Geese", "White geese by the water under a tree, with lens flare on the left", "Out and about", "assets/ph-05.jpg", 1.333],
    ["CN Tower, looking up", "The CN Tower against a cloudy blue sky", "Out and about", "assets/ph-06.jpg", 0.75],
    ["CN Tower through the beams", "The CN Tower framed between two pale steel beams", "Out and about", "assets/ph-07.jpg", 0.667],
    ["Window light", "A portrait in warm orange window light in a kitchen", "Portraits", "assets/ph-08.jpg", 0.75],
    ["Close-up", "Close-up portrait of a woman with her hand in her hair", "Portraits", "assets/img-12.jpg", 0.833],
    ["Through the leaves", "An eye peeking through green maple leaves", "Portraits", "assets/img-13.jpg", 1.41],
    ["On the bike", "A young man in a red shirt with a black backpack, turned toward the camera on a parked motorcycle on a rainy street", "Portraits", "assets/ph-09.jpg", 0.8],
  ];
  var PR = [
    ["Dairy Drop", "UI case study", "247478907/Dairy-Drop-UI-Case-Study"],
    ["Logo seamless loop", "Logo design", "256264793/Logo-seamless-loop"],
    ["Wazir Patar", "Editorial magazine design", "244591823/Wazir-Patar-Editorial-Magazine-Design"],
    ["Lose Yourself", "CD cover", "240295571/CD-Cover-Lose-Yourself"],
    ["Personal Website", "Website", "239975719/Personal-Website"],
    ["Ionots", "Website redesign", "224939321/Ionots-website-redesign"],
    ["Workik", "Website redesign, AI course generator", "224938991/Workik-website-redesign-(AI-course-generator)"],
    ["Roots and Returns", "Behance project", "224441579/Roots-and-Returns"],
    ["Salad Hut", "Behance project", "214355721/Salad-Hut"],
    ["Gift Voucher", "Voucher design", "214221659/Gift-Voucher"],
  ];
  var LY = {
    cover: ["assets/img-18.jpg", "Lose Yourself CD cover on a dark red background", 1600, 800],
    inside: ["assets/img-19.jpg", "Open CD case showing the back inlay and disc", 1600, 823],
    booklet: ["assets/img-20.jpg", "Booklet spread titled About This Track", 1600, 823],
    poster: ["assets/img-21.jpg", "Folded poster with collage artwork and the title Lose Yourself", 1600, 823],
    art: ["assets/img-22.jpg", "Collage artwork of classical figures with trumpets", 1080, 1080],
    thanks: ["assets/img-23.jpg", "Thanks for watching closing card", 1080, 1080],
    card: ["assets/img-24.jpg", "Lose Yourself CD cover", 1000, 1000],
  };
  var WP = {
      2: ["assets/img-25.jpg", "Typography: Playfair Display, Roboto and Bangers on black", 1400, 646],
      3: ["assets/img-26.jpg", "Wazir Patar magazine cover as a hanging foil-bag mockup", 1400, 1050],
      4: ["assets/img-27.jpg", "Scattered Wazir Patar magazine covers", 1400, 934],
      5: ["assets/img-28.jpg", "Magazine open on a concrete block, spotlit", 1400, 1050],
      6: ["assets/img-29.jpg", "Magazine spread resting on a red chair", 1400, 934],
      7: ["assets/img-30.jpg", "Flat spread: Wazir Patar Moves With Precision and Purpose", 1400, 1050],
      8: ["assets/img-31.jpg", "Reader holding the magazine in the dark", 1400, 934],
      10: ["assets/img-32.jpg", "Tiled magazine spreads on black", 1400, 1050],
    },
    DD = {
      1: ["assets/img-33.jpg", "Dairy Drop case study, page 1", 1300, 1005],
      5: ["assets/img-34.jpg", "Dairy Drop case study, page 5", 1300, 1005],
      6: ["assets/img-35.jpg", "Dairy Drop case study, page 6", 1300, 1005],
      8: ["assets/img-36.jpg", "Dairy Drop case study, page 8", 1300, 1005],
      12: ["assets/img-37.jpg", "Dairy Drop case study, page 12", 1300, 1005],
      14: ["assets/img-38.jpg", "Dairy Drop case study, page 14", 1300, 1005],
      17: ["assets/img-39.jpg", "Dairy Drop case study, page 17", 1300, 1005],
      18: ["assets/img-40.jpg", "Dairy Drop case study, page 18", 1300, 1005],
      22: ["assets/img-41.jpg", "Dairy Drop case study, page 22", 1300, 1005],
      23: ["assets/img-42.jpg", "Dairy Drop case study, page 23", 1300, 1005],
      24: ["assets/img-43.jpg", "Dairy Drop case study, page 24", 1300, 1005],
      26: ["assets/img-44.jpg", "Dairy Drop case study, page 26", 1300, 1005],
      27: ["assets/img-45.jpg", "Dairy Drop case study, page 27", 1300, 1005],
      29: ["assets/img-46.jpg", "Dairy Drop case study, page 29", 1300, 1005],
      30: ["assets/img-47.jpg", "Dairy Drop case study, page 30", 1300, 1005],
      32: ["assets/img-48.jpg", "Dairy Drop case study, page 32", 1300, 1005],
      33: ["assets/img-49.jpg", "Dairy Drop case study, page 33", 1300, 1005],
      34: ["assets/img-50.jpg", "Dairy Drop case study, page 34", 1300, 1005],
    };
  var WP = {
      2: ["assets/img-25.jpg", "Typography: Playfair Display, Roboto and Bangers on black", 1400, 646],
      3: ["assets/img-26.jpg", "Wazir Patar magazine cover as a hanging foil-bag mockup", 1400, 1050],
      4: ["assets/img-27.jpg", "Scattered Wazir Patar magazine covers", 1400, 934],
      5: ["assets/img-28.jpg", "Magazine open on a concrete block, spotlit", 1400, 1050],
      6: ["assets/img-29.jpg", "Magazine spread resting on a red chair", 1400, 934],
      7: ["assets/img-30.jpg", "Flat spread: Wazir Patar Moves With Precision and Purpose", 1400, 1050],
      8: ["assets/img-31.jpg", "Reader holding the magazine in the dark", 1400, 934],
      10: ["assets/img-32.jpg", "Tiled magazine spreads on black", 1400, 1050],
    },
    DD = {
      1: ["assets/img-33.jpg", "Dairy Drop case study, page 1", 1300, 1005],
      5: ["assets/img-34.jpg", "Dairy Drop case study, page 5", 1300, 1005],
      6: ["assets/img-35.jpg", "Dairy Drop case study, page 6", 1300, 1005],
      8: ["assets/img-36.jpg", "Dairy Drop case study, page 8", 1300, 1005],
      12: ["assets/img-37.jpg", "Dairy Drop case study, page 12", 1300, 1005],
      14: ["assets/img-38.jpg", "Dairy Drop case study, page 14", 1300, 1005],
      17: ["assets/img-39.jpg", "Dairy Drop case study, page 17", 1300, 1005],
      18: ["assets/img-40.jpg", "Dairy Drop case study, page 18", 1300, 1005],
      22: ["assets/img-41.jpg", "Dairy Drop case study, page 22", 1300, 1005],
      23: ["assets/img-42.jpg", "Dairy Drop case study, page 23", 1300, 1005],
      24: ["assets/img-43.jpg", "Dairy Drop case study, page 24", 1300, 1005],
      26: ["assets/img-44.jpg", "Dairy Drop case study, page 26", 1300, 1005],
      27: ["assets/img-45.jpg", "Dairy Drop case study, page 27", 1300, 1005],
      29: ["assets/img-46.jpg", "Dairy Drop case study, page 29", 1300, 1005],
      30: ["assets/img-47.jpg", "Dairy Drop case study, page 30", 1300, 1005],
      32: ["assets/img-48.jpg", "Dairy Drop case study, page 32", 1300, 1005],
      33: ["assets/img-49.jpg", "Dairy Drop case study, page 33", 1300, 1005],
      34: ["assets/img-50.jpg", "Dairy Drop case study, page 34", 1300, 1005],
    };
  function im(k) {
    return '<img class="lyi" src="' + LY[k][0] + '" alt="' + LY[k][1] + '" width="' + LY[k][2] + '" height="' + LY[k][3] + '">';
  }
  $("#lyimgs").innerHTML =
    im("cover") + im("inside") + im("booklet") + im("poster") + '<div class="lyg">' + im("art") + im("thanks") + "</div>";
  function cardL(h, src, alt, t, sm, extra) {
    return (
      '<a class="it ph ' +
      (extra || "") +
      '" href="#/' +
      h +
      '" aria-label="Open ' +
      t +
      ' case study"><img decoding="async" src="' +
      src +
      '" alt="' +
      alt +
      '"><span class="cp">' +
      t +
      "<small>" +
      sm +
      "</small></span></a>"
    );
  }
  function wpc(x) {
    return cardL("wazir-patar", WP[3][0], WP[3][1], "Wazir Patar", "Editorial design · Magazine", x);
  }
  function ddc(x) {
    return cardL("dairy-drop", DD[1][0], "Dairy Drop app on a phone mockup", "Dairy Drop", "UI/UX case study", x);
  }
  function wi(n, a) {
    return (
      '<img class="lyi" loading="lazy" src="' +
      WP[n][0] +
      '" alt="' +
      (a || WP[n][1]) +
      '" width="' +
      WP[n][2] +
      '" height="' +
      WP[n][3] +
      '">'
    );
  }
  function di(n, a, c) {
    return (
      '<img class="lyi" loading="lazy" src="' +
      DD[n][0] +
      '" alt="' +
      a +
      '" width="' +
      DD[n][2] +
      '" height="' +
      DD[n][3] +
      '">' +
      (c ? '<p class="cap">' + c + "</p>" : "")
    );
  }
  $("#wpimgs").innerHTML =
    wi(3) +
    wi(4) +
    '<div class="lyg">' +
    wi(5) +
    wi(6) +
    "</div>" +
    wi(7) +
    wi(8) +
    wi(10) +
    "<h2>Type and colour</h2><p>Playfair Display for headlines and body, Roboto for supporting text, and Bangers for the cover title. A palette of black, white and red, with orange and yellow reserved for pull quotes.</p>" +
    wi(2);
  $("#ddimgs").innerHTML =
    '<h2>The problem</h2><p class="big">“Busy individuals forget to buy essentials between work and personal commitments, leading to last minute grocery stress.”</p><ul><li>78% of busy professionals skip grocery shopping due to time constraints</li><li>Peak shopping time (4–6 PM) conflicts with work schedules</li><li>Students visit grocery stores only 1–2 times per week</li><li>Existing subscriptions feel restrictive and inflexible</li></ul>' +
    di(5, "The problem: pain points and data points") +
    "<h2>Research</h2><p>I ran user interviews, a competitive analysis (Uber Eats, Instacart, Milk &amp; More), A/B testing, and Walk &amp; Talk sessions on the wireframes.</p><ul><li>Users appreciate automation and convenience</li><li>Commitment anxiety is the #1 barrier to subscribing</li><li>Upfront pricing builds trust</li><li>Flexibility matters more than features</li></ul>" +
    di(6, "Research methods and findings") +
    di(8, "Comparable features matrix") +
    "<h2>Personas and empathy maps</h2><p>Two assumptive personas were validated against interviews and survey data, then turned into qualitative and quantitative empathy maps.</p>" +
    '<div class="lyg">' +
    di(12, "Validated persona James") +
    di(14, "Quantitative persona Sophia") +
    '</div><div class="lyg">' +
    di(17, "Qualitative empathy map") +
    di(18, "Quantitative empathy map") +
    "</div>" +
    "<h2>Flows and structure</h2><p>The assumptive flow was tested in Walk &amp; Talk sessions and refined into a validated flow, then organised into a site map and a customer journey map.</p>" +
    di(22, "Validated user flow") +
    di(23, "IA site map") +
    di(24, "Customer journey map") +
    "<h2>Sketches and wireframes</h2><p>Eight speed sketches narrowed to two concepts, tested A/B, then moved from low fidelity to high fidelity wireframes.</p>" +
    di(26, "Wireframe speed sketches") +
    di(27, "Refined sketches and A/B testing") +
    di(29, "Low-mid fidelity wireframes") +
    di(30, "Low-mid fidelity wireframes, checkout and profile") +
    "<h2>High fidelity</h2>" +
    di(32, "High fidelity screens: sign in, home, catalogue, product") +
    di(33, "High fidelity screens: cart, checkout, subscription, account") +
    di(34, "Interactive prototype on a phone") +
    '<h2>Reflection</h2><p class="big">Users don\u2019t fear automation. They fear losing control.</p><p>Watching participants hesitate at checkout, asking \u201cCan I pause if I\u2019m away?\u201d, changed everything. Users said they wanted time saving features, but their behaviour showed they needed flexibility and clear cancellation options. That shifted my approach from pushing subscriptions to building trust through transparency.</p><p>If I could start over, I\u2019d test earlier with rough prototypes instead of waiting for polished wireframes. Great UX solves human problems, not just interface problems.</p>';
  function ph(i) {
    var m = IM[i];
    return (
      '<button type="button" data-i="' +
      i +
      '" aria-label="Open ' +
      m[0] +
      '"><img decoding="async" loading="lazy" src="' +
      m[3] +
      '" alt="' +
      m[1] +
      '"></button>'
    );
  }
  $("#f1").src = DD[1][0];
  $("#f2").src = WP[3][0];
  $("#f3").src = LY.card[0];
  $("#f4").src = IM[1][3];
  $("#i-dd").src = DD[1][0];
  $("#i-wp").src = WP[3][0];
  $("#i-ly").src = LY.card[0];
  $("#i-ph").src = IM[1][3];
  function row(g) {
    var sum = 0;
    g.forEach(function (i) {
      sum += IM[i][4];
    });
    return (
      '<div class="jr" style="--s:' +
      sum.toFixed(3) +
      '">' +
      g
        .map(function (i) {
          return (
            '<button type="button" data-i="' +
            i +
            '" style="flex:' +
            IM[i][4] +
            ' 1 0" aria-label="Open ' +
            IM[i][0] +
            '"><img decoding="async" loading="lazy" src="' +
            IM[i][3] +
            '" alt="' +
            IM[i][1] +
            '"></button>'
          );
        })
        .join("") +
      "</div>"
    );
  }
  // Each inner list is one row of photos. Numbers are positions in IM above. Edit to rearrange.
  $("#g3").innerHTML = [[0, 1], [2, 3, 4], [5, 6]].map(row).join("");
  $("#g2").innerHTML = [[10, 8], [7, 9]].map(row).join("");
  var lb = $("#lb"),
    li = lb.querySelector("img"),
    lt = lb.querySelector("p"),
    cur = 0,
    list = [];
  function show(i) {
    cur = (i + list.length) % list.length;
    li.src = list[cur].src;
    li.alt = list[cur].alt;
    lt.textContent = list[cur].cap;
  }
  function zoomables(view) {
    return Array.prototype.filter.call(view.querySelectorAll("img"), function (x) {
      return !x.closest("a") && !x.closest(".back");
    });
  }
  function capOf(x, view) {
    var b = x.closest("button[data-i]");
    if (b) return IM[+b.dataset.i][0] + " · " + IM[+b.dataset.i][2];
    return x.alt || "";
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("img");
    if (!t || t.closest("dialog")) return;
    var view = t.closest('[id^="v-"]');
    if (!view || V.indexOf(view.id.slice(2)) < 0) return;
    var imgs = zoomables(view);
    var at = imgs.indexOf(t);
    if (at < 0) return;
    list = imgs.map(function (x) {
      return { src: x.currentSrc || x.src, alt: x.alt, cap: capOf(x, view) };
    });
    show(at);
    if (lb.showModal) lb.showModal();
    else lb.setAttribute("open", "");
  });
  lb.querySelector(".lx").onclick = function () {
    lb.close();
  };
  lb.querySelector(".lp").onclick = function () {
    show(cur - 1);
  };
  lb.querySelector(".ln").onclick = function () {
    show(cur + 1);
  };
  lb.addEventListener("click", function (e) {
    if (e.target === lb) lb.close();
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(cur - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      show(cur + 1);
    }
  });
  var V = ["root-returns", "dairy-drop", "demo-reel", "photography", "wazir-patar", "lose-yourself", "logos"],
    P = ["home", "work", "about", "contact"].concat(V);
  P.forEach(function (v) {
    if (V.indexOf(v) > -1) zoomables($("#v-" + v)).forEach(function (x) {
      x.setAttribute("data-z", "");
    });
  });
  function route() {
    var h = (location.hash || "").replace(/^#\/?/, "") || "home";
    if (P.indexOf(h) < 0) h = "home";
    P.forEach(function (v) {
      $("#v-" + v).hidden = v !== h;
    });
    var cur = V.indexOf(h) > -1 ? "work" : h;
    $$(".nl a").forEach(function (a) {
      if (a.getAttribute("href") === "#/" + cur) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title =
      h === "home"
        ? "Arshdeep Singh – Graphic Designer / Video Editor"
        : h.replace(/-/g, " ").replace(/\b\w/g, function (c) {
            return c.toUpperCase();
          }) + " – Arshdeep Singh";
    $$("video").forEach(function (v) {
      v.pause();
    });
    window.scrollTo(0, 0);
    if (window.__sy) window.__sy(0);
  }
  addEventListener("hashchange", route);
  route();
  /* slow smooth scroll */
  (function () {
    var fine = matchMedia("(pointer:fine)").matches,
      rm = matchMedia("(prefers-reduced-motion:reduce)").matches,
      fan = $("#fan");
    var cur = scrollY,
      tgt = scrollY,
      run = false;
    function prog() {
      if (fan) {
        var p = Math.max(0, Math.min(1, (window.pageYOffset || 0) / (innerHeight * 0.3)));
        fan.style.setProperty("--p", p.toFixed(3));
      }
    }
    function tick() {
      cur += (tgt - cur) * 0.085;
      if (Math.abs(tgt - cur) < 0.4) {
        cur = tgt;
        run = false;
      }
      scrollTo(0, cur);
      prog();
      if (run) requestAnimationFrame(tick);
    }
    window.__sy = function (y) {
      cur = tgt = y;
      prog();
    };
    if (fine && !rm) {
      addEventListener(
        "wheel",
        function (e) {
          if (e.ctrlKey || e.target.closest("dialog")) return;
          e.preventDefault();
          var max = document.documentElement.scrollHeight - innerHeight;
          tgt = Math.max(0, Math.min(max, tgt + e.deltaY * 0.9));
          if (!run) {
            run = true;
            cur = scrollY;
            requestAnimationFrame(tick);
          }
        },
        { passive: false },
      );
      addEventListener(
        "scroll",
        function () {
          if (!run) {
            cur = tgt = scrollY;
          }
          prog();
        },
        { passive: true },
      );
      addEventListener("keydown", function (e) {
        if (
          ["PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End", " "].indexOf(e.key) > -1 &&
          !/INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)
        ) {
          var m = {
            PageDown: innerHeight * 0.85,
            PageUp: -innerHeight * 0.85,
            ArrowDown: 90,
            ArrowUp: -90,
            " ": e.shiftKey ? -innerHeight * 0.85 : innerHeight * 0.85,
          };
          if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            tgt = e.key === "Home" ? 0 : document.documentElement.scrollHeight - innerHeight;
          } else {
            e.preventDefault();
            tgt = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, tgt + m[e.key]));
          }
          if (!run) {
            run = true;
            cur = scrollY;
            requestAnimationFrame(tick);
          }
        }
      });
    } else addEventListener("scroll", prog, { passive: true });
    prog();
  })();

  var rs = $("#rs");
  function openResume() {
    if (rs.showModal) rs.showModal();
    else rs.setAttribute("open", "");
  }
  rs.querySelector(".lx").onclick = function () {
    rs.close();
  };
  rs.addEventListener("click", function (e) {
    if (e.target === rs) rs.close();
  });
  $$("[data-resume]").forEach(function (x) {
    x.addEventListener("click", openResume);
  });
  $("#copy").onclick = function () {
    var t = $("#toast"),
      done = function (m) {
        t.textContent = m;
        t.classList.add("show");
        setTimeout(function () {
          t.classList.remove("show");
        }, 1800);
      };
    try {
      navigator.clipboard.writeText("sidhu210arsh@gmail.com").then(
        function () {
          done("Email copied");
        },
        function () {
          done("sidhu210arsh@gmail.com");
        },
      );
    } catch (e) {
      done("sidhu210arsh@gmail.com");
    }
  };
})();
