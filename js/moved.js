/* Static-host fallback. Targets come from the release's reviewed _redirects. */
(() => {
  const rules = JSON.parse(document.getElementById("mf-moved").textContent);
  for (const [from, to] of rules) {
    const matches = from.endsWith("*")
      ? location.pathname.startsWith(from.slice(0, -1))
      : location.pathname === from;
    if (!matches) continue;
    const destination = new URL(to, location.origin);
    if (destination.origin === location.origin && destination.pathname !== location.pathname) {
      if (!destination.hash) destination.hash = location.hash;
      location.replace(destination.href);
    }
    break;
  }
})();
