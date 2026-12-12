// Language choice. No cookies, no tracking: the chosen language is kept only in this browser (localStorage "hs-lang").
// On the English start page "/" only: a stored choice wins; without one, the first supported browser language is used.
// Every other URL keeps its language, so shared links always open as sent. Without JavaScript the site works unchanged.
(function () {
  // Supported languages come from <html data-langs="..."> (generated from content/languages.json), so no list here.
  var SUPPORTED = (document.documentElement.getAttribute("data-langs") || "en").split(" "), KEY = "hs-lang";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: choice is not remembered */ } }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-lang]");
    if (a) set(a.getAttribute("data-lang"));
  });
  if (location.pathname !== "/HikmaSphere-Preview/") return;
  var target = get();
  if (SUPPORTED.indexOf(target) < 0) {
    target = null;
    var prefs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < prefs.length && !target; i++) {
      var code = String(prefs[i]).toLowerCase().split("-")[0];
      if (SUPPORTED.indexOf(code) >= 0) target = code;
    }
  }
  if (target && target !== "en") location.replace("/HikmaSphere-Preview/" + target + "/" + location.search + location.hash);
})();
