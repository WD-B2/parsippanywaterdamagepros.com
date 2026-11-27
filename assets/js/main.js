(function () {
  "use strict";
  var ham = document.getElementById("hamburger");
  var drawer = document.getElementById("mob-drawer");
  var overlay = document.getElementById("mob-overlay");
  var closeBtn = document.getElementById("drawer-close");

  function openDrawer() {
    if (!drawer) { return; }
    drawer.hidden = false;
    overlay.classList.add("visible");
    ham.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (!drawer) { return; }
    drawer.hidden = true;
    overlay.classList.remove("visible");
    ham.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
  }
  if (ham && drawer) {
    ham.addEventListener("click", function () {
      if (drawer.hidden) { openDrawer(); } else { closeDrawer(); }
    });
    if (closeBtn) { closeBtn.addEventListener("click", closeDrawer); }
    if (overlay) { overlay.addEventListener("click", closeDrawer); }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeDrawer(); }
    });
    var links = drawer.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", closeDrawer);
    }
  }

  var toggles = document.querySelectorAll(".drawer-toggle");
  for (var t = 0; t < toggles.length; t++) {
    toggles[t].addEventListener("click", function () {
      var group = this.parentNode;
      var open = group.classList.toggle("open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var qs = document.querySelectorAll(".faq-q");
  for (var q = 0; q < qs.length; q++) {
    qs[q].addEventListener("click", function () {
      var item = this.parentNode;
      var open = item.classList.toggle("open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();
