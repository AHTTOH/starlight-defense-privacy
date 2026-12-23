// 한 페이지에 한국어와 영어를 함께 두고 하나만 보인다. ?lang=ko, ?lang=en 이 먼저이고, 없으면 브라우저 언어를 따른다.
(function () {
  var root = document.documentElement;
  var asked = new URLSearchParams(location.search).get("lang");
  var fixed = asked === "ko" || asked === "en";
  var lang = fixed ? asked : ((navigator.language || "").toLowerCase().indexOf("ko") === 0 ? "ko" : "en");
  root.setAttribute("data-lang", lang);
  root.setAttribute("lang", lang);
  addEventListener("DOMContentLoaded", function () {
    var title = document.querySelector("." + lang + " h1");
    if (title) document.title = title.textContent;
    // 고른 언어를 다른 페이지로 이어 준다
    if (fixed) document.querySelectorAll('a[href*=".html"]').forEach(function (a) {
      var parts = a.getAttribute("href").split("#");
      a.setAttribute("href", parts[0] + "?lang=" + lang + (parts[1] ? "#" + parts[1] : ""));
    });
    // 앱이 여는 주소(#refund 처럼)는 한국어 자리다. 영어로 보면 같은 항의 영어 자리(#refund-en)로 간다
    var spot = location.hash && document.getElementById(location.hash.slice(1) + (lang === "en" ? "-en" : ""));
    if (spot) spot.scrollIntoView();
  });
})();
