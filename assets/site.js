/*
 * One More Debug - site script.
 *
 * To add a page to the menu, add one line to PAGES below.
 * `href` is the path from the site root, e.g. "pages/my-page.html".
 */
const PAGES = [
  { title: "Home", href: "index.html" },
  { title: "About", href: "pages/about.html" },
  { title: "Media demo", href: "pages/media-demo.html" },
];

(function () {
  // Pages inside /pages/ need "../" in front of links to work.
  const inSubfolder = location.pathname.includes("/pages/");
  const base = inSubfolder ? "../" : "";
  const current = location.pathname.split("/").pop() || "index.html";

  const nav = document.getElementById("site-nav");
  if (nav) {
    nav.innerHTML = PAGES.map(function (p) {
      const file = p.href.split("/").pop();
      const active = file === current ? ' aria-current="page"' : "";
      return '<a href="' + base + p.href + '"' + active + ">" + p.title + "</a>";
    }).join("");
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
