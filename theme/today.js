/* The sun beside today: the list's heading for today is marked, so theme.css can set the sun next to it. It keeps
   nothing and fetches nothing; without it the list is whole. */
(function () {
  "use strict";
  var list = document.getElementById("cal-list");
  if (!list) return;
  var today = new Intl.DateTimeFormat(document.documentElement.lang || undefined, { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  function mark() {
    var days = list.querySelectorAll(".cal-day");
    for (var i = 0; i < days.length; i++) days[i].classList.toggle("is-today", days[i].textContent === today);
  }
  mark();
  if (window.MutationObserver) new MutationObserver(mark).observe(list, { childList: true });
})();
