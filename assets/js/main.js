(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var button = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (button && nav) {
    button.addEventListener("click", function () {
      var open = nav.hidden;
      nav.hidden = !open;
      button.textContent = open ? "close" : "menu";
      button.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.hidden = true;
        button.textContent = "menu";
        button.setAttribute("aria-expanded", "false");
      }
    });
  }
})();
