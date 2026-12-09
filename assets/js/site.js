(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero line: each visit starts on the next research interest, typed out
  // letter by letter, then keeps cycling through the others.
  var el = document.getElementById("typed");
  if (el) {
    var words = ["crime economics", "education economics", "applied econometrics", "causal inference"];
    var w = Math.floor(Math.random() * words.length);
    try {
      var last = parseInt(localStorage.getItem("interest"), 10);
      if (!isNaN(last)) w = (last + 1) % words.length;
      localStorage.setItem("interest", String(w));
    } catch (e) {}
    if (reduce) {
      el.textContent = words[w];
    } else {
      var i = 0, deleting = false;
      (function tick() {
        var word = words[w];
        i += deleting ? -1 : 1;
        el.textContent = word.slice(0, i);
        var delay = deleting ? 35 : 80;
        if (!deleting && i === word.length) { deleting = true; delay = 1800; }
        else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
        setTimeout(tick, delay);
      })();
    }
  }

  // Fade items in as they scroll into view.
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (n) { n.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  items.forEach(function (n) { io.observe(n); });
})();
