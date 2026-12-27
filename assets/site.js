/*
 * One More Debug - shared site script.
 *
 * To add a page to the menu, add one line to PAGES below.
 * `href` is the path from the site root, e.g. "pages/my-page.html".
 */
const PAGES = [
  { title: "home", href: "index.html" },
  { title: "about", href: "pages/about.html" },
  { title: "media", href: "pages/media-demo.html" },
];

(function () {
  var inSubfolder = location.pathname.indexOf("/pages/") !== -1;
  var base = inSubfolder ? "../" : "";
  var current = location.pathname.split("/").pop() || "index.html";

  var nav = document.getElementById("site-nav");
  if (nav) {
    nav.innerHTML = PAGES.map(function (p) {
      var file = p.href.split("/").pop();
      var active = file === current ? ' aria-current="page"' : "";
      return '<a href="' + base + p.href + '"' + active + ">" + p.title + "</a>";
    }).join("");
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // 1% better every day: how far through the year we are.
  var now = new Date();
  var start = new Date(now.getFullYear(), 0, 0);
  var day = Math.floor((now - start) / 86400000);
  var total = (now.getFullYear() % 4 === 0 && now.getFullYear() % 100 !== 0) || now.getFullYear() % 400 === 0 ? 366 : 365;
  var pct = Math.round((day / total) * 100);

  var dayEl = document.getElementById("meter-day");
  if (dayEl) dayEl.textContent = "day " + day + " / " + total;

  var valEl = document.getElementById("meter-value");
  if (valEl) valEl.textContent = pct + "%";

  var fill = document.getElementById("meter-fill");
  if (fill) {
    var paint = function () { fill.style.width = pct + "%"; };
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) paint();
    else requestAnimationFrame(function () { requestAnimationFrame(paint); });
  }
})();
