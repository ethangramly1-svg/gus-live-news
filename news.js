/* Gus Live News - builds the page from news-data.js. Prototype for entertainment only. */
(function () {
  "use strict";
  var N = window.NEWS || {};
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Fills a .slot with a photo, or a labeled placeholder showing where the image goes.
  function fillSlot(el, src, label, hint, pos) {
    if (!el) return;
    function placeholder() {
      el.classList.add("empty");
      el.innerHTML = '<div class="slot-label"><span class="cam" aria-hidden="true">📷</span>' + esc(label) +
        "<small>" + esc(hint || "Image slot: add a file in images/ and set its name in news-data.js") + "</small></div>";
    }
    if (!src) { placeholder(); return; }
    var img = new Image();
    img.alt = label; img.loading = "lazy";
    if (pos) img.style.objectPosition = pos;
    img.onerror = placeholder;
    img.src = src;
    el.innerHTML = ""; el.appendChild(img);
  }

  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : "";
  }

  // Instagram reel or post link -> its embed page
  function instagramEmbed(url) {
    var m = String(url || "").match(/instagram\.com\/(reel|reels|p|tv)\/([\w-]+)/);
    if (!m) return null;
    var kind = m[1] === "reels" ? "reel" : m[1];
    var link = "https://www.instagram.com/" + kind + "/" + m[2] + "/";
    return { link: link, embed: link + "embed/" };
  }

  // Puts a YouTube or Instagram player into box, and a "watch on" link into linkEl. Returns false if the link isn't one of those.
  function embedVideo(box, linkEl, url, title) {
    var vid = youtubeId(url), ig = instagramEmbed(url);
    if (vid) {
      box.classList.remove("vertical");
      box.innerHTML = '<iframe src="https://www.youtube.com/embed/' + vid + '" title="' + esc(title || "Video") +
        '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
      linkEl.href = "https://www.youtube.com/watch?v=" + vid; linkEl.textContent = "▶ Watch on YouTube"; linkEl.hidden = false;
      return true;
    }
    if (ig) {
      box.classList.add("vertical");
      box.innerHTML = '<iframe src="' + ig.embed + '" title="' + esc(title || "Video") +
        '" loading="lazy" scrolling="no" allowtransparency="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>';
      linkEl.href = ig.link; linkEl.textContent = "▶ Watch on Instagram"; linkEl.hidden = false;
      return true;
    }
    return false;
  }

  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  // Brand + nav
  if (N.brand) {
    $("#brand-short").textContent = N.brand.short;
    $("#brand-name").textContent = N.brand.name;
    $("#footer-brand").textContent = N.brand.name;
  }
  $("#mainnav").innerHTML = (N.nav || []).map(function (n) { return '<a href="#top">' + esc(n) + "</a>"; }).join("");

  // Latest strip (duplicated for a seamless loop)
  var latest = (N.latest || []).map(function (l) { return "<span><b>" + esc(l.time) + "</b>" + esc(l.text) + "</span>"; }).join("");
  $("#latest-track").innerHTML = latest + latest;

  // Breaking hero
  var B = N.breaking || {};
  if (B.show === false) $("#breaking-tag").classList.add("hidden");
  $("#lead-headline").innerHTML = (B.headline || []).map(function (line, i) {
    return '<span class="line' + (i === 1 ? " alt" : "") + '">' + esc(line) + "</span>";
  }).join("");
  $("#lead-summary").textContent = B.summary || "";
  $("#lead-byline").textContent = B.byline || "";
  fillSlot($("#lead-photo"), B.photo, B.photoLabel || "Lead story photo", null, B.pos);
  if (B.tall) document.querySelector(".lead-photo").classList.add("tall");
  $("#lead-caption").textContent = B.photoCaption || "";

  // Marquee
  var words = (N.marquee || []).map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
  $("#marquee-track").innerHTML = words + words + words;

  // Live updates
  $("#timeline").innerHTML = (N.updates || []).map(function (u) {
    return '<li class="' + (u.isNew ? "new" : "") + '"><time>' + esc(u.time) + "</time>" +
      (u.isNew ? '<span class="new-badge">NEW</span>' : "") +
      "<h3>" + esc(u.text) + "</h3>" + (u.detail ? "<p>" + esc(u.detail) + "</p>" : "") + "</li>";
  }).join("");

  // Top stories
  var grid = $("#story-grid");
  grid.innerHTML = (N.stories || []).map(function (s, i) {
    var open = s.link ? '<a class="story" href="' + esc(s.link) + '">' : '<article class="story">';
    var close = s.link ? "</a>" : "</article>";
    return open + '<div class="slot" data-i="' + i + '"></div><div class="story-body">' +
      '<span class="story-tag">' + esc(s.tag) + "</span><h3>" + esc(s.headline) + '</h3><p class="story-meta">' + esc(s.meta) + "</p></div>" + close;
  }).join("");
  (N.stories || []).forEach(function (s, i) {
    fillSlot(grid.querySelector('.slot[data-i="' + i + '"]'), s.photo, s.headline || ("Story photo: " + s.tag), null, s.pos);
  });

  // On air
  var A = N.onAir || {};
  $("#player-title").textContent = A.title || "";
  $("#stream-kicker").textContent = A.kicker || "";
  $("#stream-title").textContent = A.title || "";
  $("#stream-deck").textContent = A.deck || "";
  embedVideo($("#player"), $("#watch-link"), A.video, A.title);

  // Sneak peek of the next stream
  var P = A.sneakPeek;
  if (P) {
    $("#peek").hidden = false;
    fillSlot($("#peek-photo"), P.photo, P.title || "Sneak peek", null, P.pos);
    $("#peek-label").textContent = P.label || "";
    $("#peek-title").textContent = P.title || "";
    $("#peek-text").textContent = P.text || "";
  }

  // Previously on Gus Live (replay)
  var R = N.replay;
  if (R) {
    $("#replay").hidden = false;
    $("#replay-label").textContent = R.label || "";
    $("#replay-title").textContent = R.title || "";
    $("#replay-text").textContent = R.text || "";
    $("#replay-quote").textContent = R.quote || "";
    $("#replay-quote").hidden = !R.quote;
    fillSlot($("#replay-photo"), R.photo, R.title || "Replay photo", null, R.pos);
    $("#replay-caption").textContent = R.photoCaption || "";
    if (!embedVideo($("#replay-player"), $("#replay-link"), R.video, R.title)) {
      $("#replay-player").innerHTML = '<div class="player-placeholder"><span class="play" aria-hidden="true">▶</span><span class="slot-hint">Replay slot: paste a YouTube or Instagram link into replay.video</span></div>';
    }
  }
  $("#schedule").innerHTML = (A.schedule || []).map(function (s) {
    return '<li><span class="when">' + esc(s.when) + " · " + esc(s.time) + '</span><span class="show">' + esc(s.show) + "</span></li>";
  }).join("");

  // Alerts sign-up: sends to Buttondown when alerts.buttondownUser is set, otherwise prototype message
  var AL = N.alerts || {};
  if (N.alerts) { $("#alerts-title").textContent = AL.title; $("#alerts-text").textContent = AL.text; }
  var form = $("#alert-form"), email = $("#alert-email");
  var bdUser = String(AL.buttondownUser || "").trim();
  if (bdUser) {
    form.action = "https://buttondown.com/api/emails/embed-subscribe/" + encodeURIComponent(bdUser);
    email.name = "email";
  }
  form.addEventListener("submit", function (e) {
    if (!bdUser) {
      e.preventDefault();
      toast("🎭 Thanks! This is just a prototype, so no emails are sent yet. Gus Gus appreciates the enthusiasm.");
      email.value = "";
      return;
    }
    // The form posts quietly into a hidden frame, so the visitor stays on the page.
    var btn = form.querySelector("button");
    btn.disabled = true;
    setTimeout(function () {
      toast("💌 You're signed up! Watch your inbox for one thank-you email from Gus Live News. That's the only one, since this site is just for fun.");
      email.value = ""; btn.disabled = false;
    }, 600);
  });

  // Footer
  $("#footer-links").innerHTML = (N.footerLinks || []).map(function (l) { return '<a href="#top">' + esc(l) + "</a>"; }).join(" · ");
  $("#legal-name").textContent = N.legalName || "";

  // Pause motion
  var mt = $("#motion-toggle");
  mt.addEventListener("click", function () {
    var p = document.body.classList.toggle("paused");
    mt.textContent = p ? "Play motion" : "Pause motion";
    mt.setAttribute("aria-pressed", p ? "true" : "false");
  });
})();
