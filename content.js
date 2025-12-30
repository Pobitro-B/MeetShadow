console.log("MeetShadow content script loaded");

let enabled = false;
let blurred = new Set();
let observer = null;

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action !== "TOGGLE_BLUR") return;

  enabled = !enabled;
  enabled ? enableBlur() : disableBlur();
});

/* ---------------- CORE ---------------- */

function enableBlur() {
  blurAll();
  startObserver();
  console.log("MeetShadow enabled");
}

function disableBlur() {
  stopObserver();
  unblurAll();
  console.log("MeetShadow disabled");
}

/* ---------------- BLUR LOGIC ---------------- */

function blurAll() {
  const targets = document.querySelectorAll(`
    /* Gmail inbox + email view */
    span[email],
    span[data-hovercard-id],
    span.go,
    tr.zA td[role="gridcell"],

    /* Google Account switcher */
    div[aria-label="Account and settings"],
    div.eYSAde,
    div.hCDve,
    div.GFYYTb,
    div.Lvwayc
  `);

  targets.forEach(blurElement);
}


function blurElement(el) {
  if (el.dataset.meetshadow) return;

  el.dataset.meetshadow = "true";

  el.style.filter = "blur(6px)";
  el.style.background = "rgba(255, 255, 255, 0)";
  el.style.borderRadius = "4px";
  el.style.transition = "filter 0.15s ease";

  // Optional sanity saver: reveal on hover
  el.addEventListener("mouseenter", reveal);
  el.addEventListener("mouseleave", hide);

  blurred.add(el);
}

function reveal(e) {
  e.currentTarget.style.filter = "none";
}

function hide(e) {
  if (!enabled) return;
  e.currentTarget.style.filter = "blur(6px)";
}

/* ---------------- UNBLUR ---------------- */

function unblurAll() {
  blurred.forEach(el => {
    el.style.filter = "";
    el.style.background = "";
    el.style.borderRadius = "";
    el.style.transition = "";

    el.removeEventListener("mouseenter", reveal);
    el.removeEventListener("mouseleave", hide);

    delete el.dataset.meetshadow;
  });

  blurred.clear();
}

/* ---------------- OBSERVER ---------------- */

function startObserver() {
  if (observer) return;

  observer = new MutationObserver(() => {
    if (enabled) blurAll();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

function stopObserver() {
  if (!observer) return;
  observer.disconnect();
  observer = null;
}
