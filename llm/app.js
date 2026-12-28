/* A cached copy of a retired demo can still request its old script. */
(() => {
  const demos = [
    ["llm-app", "/infinigram/", "Explore the language model"],
    ["jigsaw-root", "/games/", "Visit Games"]
  ];
  for (const [id, path, title] of demos) {
    const demo = document.getElementById(id);
    if (!demo) continue;
    const link = document.createElement("a");
    link.href = path;
    link.textContent = title;
    demo.replaceChildren("This demo is archived. ", link);
  }
})();
