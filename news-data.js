/* ==========================================================================
   GUS LIVE NEWS  -  every headline, time and photo lives in this one file.
   Edit the text in quotes and refresh the page. Nothing else needs to change.

   PHOTOS
   - Put images in images/ and write the file name below,
     e.g. photo: "images/lead.jpg".
   - Leave photo: "" and the page shows a labeled placeholder box instead,
     so you can see exactly where each picture goes.
   - pos: "50% 20%" (optional) moves the crop so faces stay in the frame.

   VIDEOS
   - Any YouTube or Instagram reel link works.

   Everything on this site is made up for entertainment. It is a prototype,
   an experiment, and not real news.
   ========================================================================== */

window.NEWS = {

  /* ---------- Top bar ---------- */
  brand: { short: "GL", name: "GUS LIVE NEWS" },
  nav: ["Live", "Gus Gus", "Love Auctions", "Family", "Weather", "Replays"],

  /* ---------- LATEST: the scrolling headline strip under the menu ---------- */
  latest: [
    { time: "9:41 AM", text: "Gus Gus goes LIVE Wednesday at 7 PM: \"Heart of Gold\" special confirmed" },
    { time: "9:15 AM", text: "Ethan Gramly bid hits $5,000,000. Auction house reportedly \"stunned\"" },
    { time: "8:52 AM", text: "Sneak peek drops: the whole Heredia crew spotted under the string lights" },
    { time: "8:30 AM", text: "Replay of \"Dinner with the Heredias\" passes another round of happy tears" },
    { time: "7:58 AM", text: "Forecast: 100% chance of Gus Gus, with scattered compliments all day" }
  ],

  /* ---------- BREAKING: the big top story ---------- */
  breaking: {
    show: true,                                   // false hides the red BREAKING tag
    headline: ["Still dancing:", "Gus & Leah prove a heart of gold", "never goes out of style"],
    summary: "Years after the $2,000,000 paddle raise that started it all, Gus and Leah Heredia were caught slow-dancing like the room was empty. Sources confirm the sparkly jacket was intentional. What's still unknown: whether anyone else in the room stood a chance.",
    byline: "By the Gus Live News Desk · Updated Tue, Dec 22 · 9:41 AM · Source: the dance floor",
    photo: "images/first-dance.jpg",
    pos: "50% 40%",
    tall: true,                                   // true = portrait-shaped frame for a tall photo
    photoLabel: "Gus and Leah Heredia dancing",
    photoCaption: "Gus Gus and Leah share a dance under the twinkle lights. Witnesses describe the moment as \"priceless, and Gus Gus would know.\""
  },

  /* ---------- The big scrolling words ---------- */
  marquee: ["BREAKING", "LIVE", "GUS GUS", "HEART OF GOLD", "HEREDIA"],

  /* ---------- LIVE UPDATES: newest first ---------- */
  updates: [
    { time: "9:41 AM", isNew: true, text: "Gus Gus confirms a LIVE special: Wednesday, Dec 23 at 7:00 PM",
      detail: "\"Heart of Gold\" will be unfiltered and unscripted, and the gavel stays in its case for the whole hour." },
    { time: "9:15 AM", text: "Official statement from Gus Gus: \"Love was never for sale. The auctions were just for fun.\"",
      detail: "He then reportedly winked and checked the GusHarmony leaderboard anyway." },
    { time: "8:52 AM", text: "Sneak peek released for Christmas Morning with the Heredias",
      detail: "The whole crew, holding hands under the string lights. Our desk is not okay." },
    { time: "8:30 AM", text: "Replay of \"Dinner with the Heredias\" now streaming",
      detail: "The table was set, the neon sign said NO SALT NO LIFE, and the conversation was seasoned to perfection." },
    { time: "7:58 AM", text: "First report: someone saw Gus Gus smiling at 7 AM",
      detail: "Source: literally everyone who has ever met Gus Gus." }
  ],

  /* ---------- TOP STORIES: six story cards (link: where the card jumps to) ---------- */
  stories: [
    { tag: "LOVE AUCTIONS", headline: "Record bid: Ethan Gramly crowned GusHarmony's $5,000,000 Most Valuable Lot",
      meta: "Tue, Dec 22 · 3 min read", photo: "images/ethan-auction-card.jpg", pos: "30% 15%" },
    { tag: "GUS GUS", headline: "Inside the boardroom: Gus Gus runs the 9 AM meeting on coffee and confidence",
      meta: "Mon, Dec 21 · 4 min read", photo: "images/boardroom.jpg", pos: "45% 40%" },
    { tag: "BIG STAGE", headline: "Gus & Leah take the stage, plaque in hand, smiles at full volume",
      meta: "Mon, Dec 21 · 2 min read", photo: "images/big-stage.jpg", pos: "50% 30%" },
    { tag: "DINNER", headline: "No salt, no life: Leah finds the best table in the house (again)",
      meta: "Sun, Dec 20 · 5 min read", photo: "images/dinner-no-salt-no-life.jpg", pos: "55% 30%", link: "#replay" },
    { tag: "WEATHER", headline: "Forecast at the Heredia ocean view: sunny, 72 and absolutely zero stress",
      meta: "Sun, Dec 20 · 1 min read", photo: "images/ocean-view.jpg", pos: "50% 45%" },
    { tag: "FAMILY", headline: "Sneak peek: the whole Heredia crew is coming to Christmas morning",
      meta: "Tue, Dec 22 · 2 min read", photo: "images/family-sneak-peek.jpg", pos: "50% 92%", link: "#live" }
  ],

  /* ---------- ON AIR: the live stream box, the schedule and the sneak peek ---------- */
  onAir: {
    // A YouTube or Instagram link (leave "" for the placeholder)
    video: "https://www.instagram.com/reel/CWriFSFJ7b_/",
    kicker: "🔴 EXCLUSIVE · ON AIR",
    title: "Heart of Gold: Gus Spills What It Really Means to Love Like You Mean It",
    deck: "No gavel, no bidding war, no script. Just Gus Gus, unfiltered, on faith, family and why the best things in life were never for sale.",
    schedule: [
      { when: "LIVE",  time: "WED, DEC 23 · 7:00 PM", show: "Heart of Gold: Gus Spills It All" },
      { when: "NEXT",  time: "FRI, DEC 25 · 10:00 AM", show: "Christmas Morning with the Heredias" },
      { when: "LATER", time: "THU, DEC 31 · 11:00 PM", show: "New Year's Countdown: Gus Gus Predicts 2027's Power Couples" }
    ],
    sneakPeek: {
      label: "SNEAK PEEK · FRI, DEC 25 · 10:00 AM",
      title: "Christmas Morning with the Heredias",
      text: "String lights, matching smiles and the whole crew walking in step. Pour the hot chocolate early, this one's a family affair.",
      photo: "images/family-sneak-peek.jpg",
      pos: "50% 90%"
    }
  },

  /* ---------- PREVIOUSLY ON GUS LIVE: a past live stream (replay) ---------- */
  replay: {
    label: "REPLAY · AIRED SUN, DEC 20 · 6:00 PM",
    title: "Dinner with the Heredias: No Salt, No Life",
    text: "Gus and Leah pulled up a chair at their favorite spot and served up two hours of stories, belly laughs and the secret family recipe for a marriage that never loses its flavor. Spoiler: the secret ingredient is Gus Gus.",
    quote: "\"Love is like a good steak. Season it every day and never rush it.\" — Gus Gus",
    video: "https://www.instagram.com/reel/CYF0P51oEKA/",
    photo: "images/dinner-no-salt-no-life.jpg",
    pos: "55% 35%",
    photoCaption: "Leah saves the best seat in the house, under the famous NO SALT NO LIFE sign."
  },

  /* ---------- Alerts sign-up box ---------- */
  alerts: {
    title: "BE THE FIRST TO KNOW",
    text: "Breaking Gus Gus news alerts in your inbox.",
    // Your Buttondown username (from buttondown.com). When this is filled in, every
    // email typed into the form is added to your Buttondown subscriber list, and
    // Buttondown sends that person one email (set its text to "Thank you for signing up").
    // No other emails go out unless you write and send one from Buttondown yourself.
    // Leave it "" and the form just shows a "this is a prototype" message.
    buttondownUser: "EthanCGramly"
  },

  /* ---------- Footer ---------- */
  footerLinks: ["About", "Corrections", "Editorial standards", "Contact", "Privacy"],
  legalName: "Gus Live News"
};
