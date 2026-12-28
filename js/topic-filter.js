/* The tag directory sorts tags. A topic page filters the articles on that tag. */
(() => {
  const input = document.getElementById("tag-search-input");
  const empty = document.getElementById("no-results-fallback");
  const cards = [...document.querySelectorAll(".post-list > .post-item")];
  if (!input || !cards.length) return;
  function filter() {
    const text = input.value.trim().toLocaleLowerCase();
    let matches = 0;
    for (const card of cards) {
      card.hidden = !card.textContent.toLocaleLowerCase().includes(text);
      if (!card.hidden) matches++;
    }
    if (empty) empty.style.display = matches ? "none" : "block";
  }
  input.addEventListener("input", filter);
  filter();
})();
