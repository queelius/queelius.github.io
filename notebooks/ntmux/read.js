"use strict";
const get = q => document.querySelector(q);
const toolbar = get(".toolbar");
const search = get("#find"), speaker = get("#speaker");
const reduceText = text => text.toLowerCase().replace(/\s+/g, " ").trim();
const turns = [...document.querySelectorAll(".turn")].map(el => ({
  el, body: reduceText(el.id + " " + el.querySelector(".speech").textContent),
}));
const groups = [...document.querySelectorAll(".log details, .chapter")];
function filter() {
  const q = reduceText(search.value);
  let matches = 0;
  for (const {el, body} of turns) {
    el.hidden = Boolean((speaker.value && el.dataset.kind !== speaker.value) || !body.includes(q));
    if (!el.hidden) matches++;
  }
  for (const el of groups) {
    el.hidden = !el.querySelector(".turn:not([hidden])");
    if (el.tagName === "DETAILS") el.open = !el.hidden && Boolean(q || speaker.value);
  }
  get("#none").hidden = matches > 0;
  get("output").textContent = matches + " of " + turns.length;
}
function reset() {
  search.value = "";
  speaker.value = "";
  filter();
}
function reveal() {
  const dest = document.getElementById(location.hash.slice(1));
  if (!dest || !dest.matches(".chapter, .turn")) return;
  if (dest.closest("[hidden]")) reset();
  const details = dest.closest("details");
  if (details) details.open = true;
  dest.scrollIntoView({block:"start"});
}
search.addEventListener("input", filter);
speaker.addEventListener("change", filter);
get("#reset").addEventListener("click", () => { reset(); search.focus(); });
window.addEventListener("hashchange", reveal);
toolbar.hidden = false;
filter();
document.fonts.ready.then(reveal);
