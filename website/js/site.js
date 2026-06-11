/* Shared header/footer for the Practitioner Research Network site.
   Each page has <div id="site-header"></div> and <div id="site-footer"></div>;
   this script fills them and highlights the active nav item (from
   the <body data-page="..."> attribute). */

(function () {
  "use strict";

  // Where the companion app lives relative to the website pages.
  // Adjust when deploying (e.g., to "/app/" on a shared domain).
  var APP_URL = "../app/index.html";

  var NAV = [
    { page: "home", href: "index.html", label: "Home" },
    { page: "book", href: "book.html", label: "The Book" },
    { page: "projects", href: "projects.html", label: "Project Registry" },
    { page: "training", href: "training.html", label: "Training & Workshops" },
    { page: "consulting", href: "consulting.html", label: "Consulting" },
    { page: "community", href: "community.html", label: "Community & Contact" }
  ];

  var current = document.body.getAttribute("data-page") || "";

  var navLinks = NAV.map(function (n) {
    var cls = n.page === current ? ' class="active"' : "";
    return '<a href="' + n.href + '"' + cls + ">" + n.label + "</a>";
  }).join("");

  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<header class="site-header"><div class="wrap">' +
      '<a class="site-brand" href="index.html">' +
      '<span class="mark">PRN</span>' +
      '<span><strong>Practitioner Research Network</strong>' +
      '<small>Research by practitioners, for practice</small></span></a>' +
      '<nav class="site-nav">' + navLinks +
      '<a class="cta" href="' + APP_URL + '">Launch the App</a>' +
      "</nav></div></header>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-cols">' +
      "<div><h3>Practitioner Research Network</h3>" +
      '<p class="small">A community of social workers, nurses, and health professionals doing systematic research on their own practice, built around the textbook published by Johns Hopkins University Press.</p></div>' +
      "<div><h3>Explore</h3><ul>" +
      '<li><a href="book.html">About the book</a></li>' +
      '<li><a href="' + APP_URL + '">The companion app</a></li>' +
      '<li><a href="projects.html">Project registry</a></li>' +
      "</ul></div>" +
      "<div><h3>Work with us</h3><ul>" +
      '<li><a href="training.html">Courses and workshops</a></li>' +
      '<li><a href="consulting.html">Consulting</a></li>' +
      '<li><a href="community.html">Join the community</a></li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom">&copy; ' + new Date().getFullYear() +
      " Practitioner Research Network. The textbook is published by Johns Hopkins University Press; this site is maintained by the author team.</div>" +
      "</div></footer>";
  }
})();
