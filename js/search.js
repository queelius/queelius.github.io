/* Search for /search/. tools/search_index.py writes both files this reads.
   pages.json names every page and is enough to answer a first query.
   words.json says which pages use a word, and arrives a moment later. */
(() => {
  const PAGES = "/search/pages.json";
  const WORDS = "/search/words.json";
  const STEP = 10;

  // Keep in step with words() in tools/search_index.py.
  function split(text) {
    const plain = text.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
      .replaceAll("c++", "cpp").replaceAll("’", "'").replace(/'s(?![\p{L}\p{N}_])/gu, "").replaceAll("'", "");
    return (plain.match(/[\p{L}\p{N}]+/gu) || []).map(singular);
  }

  function singular(word) {
    if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
    if (word.length > 3 && word.endsWith("s") && !"sui".includes(word.at(-2))) return word.slice(0, -1);
    return word;
  }

  // One bit for each letter a word uses. Two words a typo apart cannot differ by many.
  const letters = word => [...word].reduce((bits, c) => bits | (1 << (c.charCodeAt(0) % 32)), 0);
  function differ(a, b) {
    let bits = a ^ b, count = 0;
    for (; bits; bits &= bits - 1) count++;
    return count;
  }

  // Letters added, dropped, changed or swapped with a neighbor. Stops counting above the limit.
  function typos(a, b, limit) {
    let older = [], last = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], older[j - 2] + 1);
      }
      if (Math.min(...row) > limit) return limit + 1;
      [older, last] = [last, row];
    }
    return last[b.length];
  }

  const IN = { title: 8, tag: 4, summary: 2.5, often: 2, once: 1 };

  function engine({ pages, sections, stop, edition }) {
    const skip = new Set(stop);
    const vocabulary = new Map(); // word -> Map(page number -> weight of the best places it appears)
    const titles = pages.map(page => split(page.title));
    const names = titles.map(words => words.join(" "));
    const summaries = pages.map(page => split(page.description || "").join(" "));
    const tags = pages.map(page => new Set((page.tags || []).map(tag => split(tag).join(" "))));

    function put(word, number, weight) {
      let found = vocabulary.get(word);
      if (!found) vocabulary.set(word, found = new Map());
      found.set(number, (found.get(number) || 0) + weight);
    }
    pages.forEach((page, number) => {
      const add = (text, weight) => { for (const word of new Set(split(text))) put(word, number, weight); };
      add(page.title, IN.title);
      add([...(page.tags || []), page.parent || "", (page.date || "").slice(0, 4)].join(" "), IN.tag);
      add(page.description || "", IN.summary);
    });

    function addWords(body) {
      if (body.edition !== edition) return false; // The site changed between the two downloads.
      for (const [word, postings] of Object.entries(body.words)) {
        let number = 0;
        for (const posting of postings) {
          number += posting >> 1;
          put(word, number, posting & 1 ? IN.often : IN.once);
        }
      }
      return true;
    }

    // Pages for one typed word: the word itself, longer words it begins, or its likely spelling.
    let guessed = false;
    function lookup(word, guess) {
      const best = new Map();
      const take = (known, factor) => {
        const rarity = Math.log(1 + pages.length / vocabulary.get(known).size);
        for (const [number, weight] of vocabulary.get(known)) {
          best.set(number, Math.max(best.get(number) || 0, weight * rarity * factor));
        }
      };
      if (vocabulary.has(word)) take(word, 1);
      if (word.length > 2) for (const known of vocabulary.keys()) if (known !== word && known.startsWith(word)) take(known, 0.4);
      if ((guess || !best.size) && word.length > 3 && !vocabulary.has(word)) {
        const limit = word.length > 7 ? 2 : 1;
        const used = letters(word);
        for (const known of vocabulary.keys()) {
          if (known.length < 4 || Math.abs(known.length - word.length) > limit || differ(used, letters(known)) > 2 * limit) continue;
          const distance = typos(word, known, limit);
          if (distance <= limit) {
            take(known, 0.5 / distance);
            guessed = true;
          }
        }
      }
      return best;
    }

    function search(query) {
      const typed = split(query);
      const name = typed.join(" ");
      const asked = [...new Set(typed.filter(word => !skip.has(word)))];
      const terms = asked.length ? asked : [...new Set(typed)];
      guessed = false;
      const gather = guess => {
        const sums = new Map();
        for (const found of terms.map(word => lookup(word, guess))) {
          for (const [number, score] of found) {
            const sum = sums.get(number) || { hits: 0, score: 0 };
            sums.set(number, { hits: sum.hits + 1, score: sum.score + score });
          }
        }
        return sums;
      };
      let scores = gather(false);
      // "dark mater" could be the start of "material". When few pages have every word, try other spellings too.
      if ([...scores.values()].filter(sum => sum.hits === terms.length).length < 3 && terms.some(word => !vocabulary.has(word))) {
        scores = gather(true);
      }
      names.forEach((title, number) => { if (title === name && !scores.has(number)) scores.set(number, { hits: terms.length, score: 0 }); });
      const hits = Math.max(0, ...[...scores.values()].map(sum => sum.hits));
      const ranked = [];
      for (const [number, sum] of scores) {
        if (sum.hits < hits) continue;
        const page = pages[number];
        const title = new Set(titles[number]);
        const share = terms.filter(word => title.has(word)).length / Math.max(1, [...title].filter(word => !skip.has(word)).length);
        const within = text => typed.length > 1 && ` ${text} `.includes(` ${name} `);
        const phrase = within(names[number]) ? 1 : within(summaries[number]) || tags[number].has(name) ? 0.5 : 0;
        const { weight = 1, notes = false } = sections[page.section] || {};
        const score = sum.score * (1 + share + phrase) * weight + (names[number] === name ? 1000 * weight : 0);
        // A note on someone else's work goes with the notes, unless the reader named it.
        ranked.push({ page, score, note: notes && share < 1, key: page.parent ? page.permalink : names[number] });
      }
      ranked.sort((a, b) => b.score - a.score || (b.page.date || "").localeCompare(a.page.date || ""));
      const group = found => {
        // A book can have its own page, a project page and a paper. Show the best and link the rest beside it.
        const groups = new Map();
        for (const { page, key } of found) {
          if (groups.has(key)) groups.get(key).also.push(page);
          else groups.set(key, { page, also: [] });
        }
        return [...groups.values()];
      };
      const own = ranked.filter(found => !found.note);
      return { results: group(own), notes: group(ranked.filter(found => found.note && !own.some(o => o.key === found.key))),
        every: hits >= terms.length, guessed };
    }
    return { search, addWords };
  }

  const read = async url => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return response.json();
  };

  const escapeHtml = text => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  // Mark the words the reader typed, including the longer words they begin.
  function mark(text, terms) {
    return escapeHtml(text).replace(/&#\d+;|[\p{L}\p{N}]+/gu, word =>
      word[0] !== "&" && split(word).some(w => terms.some(term => w === term || (term.length > 2 && w.startsWith(term))))
        ? `<mark>${word}</mark>` : word);
  }

  let sections = {};
  const label = page => [sections[page.section]?.title || "Page", page.parent].filter(Boolean).join(" › ");
  const day = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" });

  function row({ page, also }, terms) {
    // Notes carry the date they were imported, which says nothing about the work.
    const dated = page.date && !sections[page.section]?.notes;
    const facts = [escapeHtml(label(page)), dated && `<time datetime="${page.date}">${day.format(new Date(page.date))}</time>`,
      page.history && `<a href="${escapeHtml(page.history[0])}">How this changed</a>`].filter(Boolean);
    const rest = also.map(other => `<a href="${escapeHtml(other.permalink)}">${escapeHtml(label(other))}</a>`);
    return `<li><h2><a class="search-hit" href="${escapeHtml(page.permalink)}">${mark(page.title, terms)}</a></h2>
      ${page.description ? `<p>${mark(page.description, terms)}</p>` : ""}
      <p class="search-facts">${facts.join(" · ")}${rest.length ? ` · Also in ${rest.join(", ")}` : ""}</p></li>`;
  }

  let ready = null, current = null, complete = false, shown = STEP;
  function load() {
    ready ??= read(PAGES).then(data => {
      sections = data.sections;
      current = engine(data);
      read(WORDS).then(body => { complete = current.addWords(body); }).catch(() => { complete = false; }).then(() => {
        const input = document.getElementById("search-input");
        if (!complete || !(input?.value.trim().length > 1)) return;
        // A reader may already be in the list. Refresh it under them and keep their place.
        const held = document.activeElement?.closest("#search-results a")?.getAttribute("href");
        performSearch(input.value.trim()).then(() => {
          const links = [...document.querySelectorAll("#search-results a")];
          if (held) (links.find(link => link.getAttribute("href") === held) || links[0])?.focus();
        });
      });
    }).catch(error => { ready = null; throw error; });
    return ready;
  }

  let version = 0;
  async function performSearch(query) {
    const asked = ++version;
    const list = document.getElementById("search-results");
    const status = document.getElementById("search-status");
    const more = document.getElementById("search-more");
    try {
      await load();
    } catch {
      if (asked === version) status.textContent = "Search did not load. Check your connection and try again.";
      return;
    }
    if (asked !== version) return;
    const found = current.search(query);
    const results = found.results.length ? found.results : found.notes;
    const terms = split(query);
    list.innerHTML = results.slice(0, shown).map(result => row(result, terms)).join("");
    more.hidden = results.length <= shown;
    const notes = document.getElementById("search-notes");
    notes.hidden = !found.notes.length || results === found.notes;
    notes.querySelector("summary").textContent = `${found.notes.length} reading ${found.notes.length === 1 ? "note" : "notes"} and tag pages also match`;
    notes.querySelector("ol").innerHTML = found.notes.map(note => row(note, terms)).join("");
    const count = found.guessed
      ? `No exact match for that spelling. ${results.length === 1 ? "1 page comes" : `${results.length} pages come`} close`
      : `${results.length} ${results.length === 1 ? "page matches" : "pages match"}`;
    if (!results.length) status.textContent = "Nothing matches. Try fewer words, or browse the archive and tags below.";
    else if (!found.every) status.textContent = `No page has all of those words. ${results.length === 1 ? "1 page comes" : `${results.length} pages come`} closest.`;
    else status.textContent = results.length > shown ? `${count}. Showing the first ${shown}.` : `${count}.`;
  }

  function start() {
    const input = document.getElementById("search-input");
    const list = document.getElementById("search-results");
    const more = document.getElementById("search-more");
    const status = document.getElementById("search-status");
    if (!input || !list) return;
    let timer;

    function run() {
      clearTimeout(timer);
      const query = input.value.trim();
      shown = STEP;
      const url = new URL(window.location.href);
      if (query) url.searchParams.set("q", query); else url.searchParams.delete("q");
      window.history.replaceState({}, "", url);
      if (query.length > 1) return performSearch(query);
      version++;
      list.innerHTML = "";
      more.hidden = document.getElementById("search-notes").hidden = true;
      status.textContent = "Type at least two characters.";
    }
    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 150); });
    input.form?.addEventListener("submit", event => { event.preventDefault(); run(); });
    more.addEventListener("click", async () => {
      const next = shown;
      shown += STEP;
      await performSearch(input.value.trim());
      list.querySelectorAll(".search-hit")[next]?.focus();
    });
    // Tab reaches every result. The arrow keys are a shortcut through the same links.
    document.addEventListener("keydown", event => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const stops = [input, ...list.querySelectorAll(".search-hit")];
      const at = stops.indexOf(document.activeElement);
      if (at < 0 || stops.length < 2) return;
      event.preventDefault();
      stops[Math.min(stops.length - 1, Math.max(0, at + (event.key === "ArrowDown" ? 1 : -1)))].focus();
    });
    const asked = new URLSearchParams(window.location.search).get("q");
    if (asked) input.value = asked;
    load().catch(() => {});
    if (input.value.trim().length > 1) performSearch(input.value.trim());
  }

  window.siteSearch = { engine, performSearch };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
