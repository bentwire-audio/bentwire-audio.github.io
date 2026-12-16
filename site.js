// Bentwire site: spec-sheet rows open their plugin page.
document.querySelectorAll("tr[data-plugin-row]").forEach((row) =>
  row.addEventListener("click", (e) => { if (!e.target.closest("a")) row.querySelector("a.open").click(); }));
