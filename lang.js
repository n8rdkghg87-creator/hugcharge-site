// 语言切换：默认跟随浏览器语言（中文 → 中文，其他 → English），选择会被记住。
// 没有 JS 时两种语言上下都显示。
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var saved = null;
  try { saved = localStorage.getItem("hc-lang"); } catch (e) {}
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  var lang = saved || (/^zh/i.test(nav) ? "zh" : "en");

  function apply(l) {
    lang = l;
    root.lang = l === "zh" ? "zh-Hans" : "en";
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.classList.toggle("on", el.getAttribute("data-lang") === l);
    });
    try { localStorage.setItem("hc-lang", l); } catch (e) {}
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });
  apply(lang);
})();
