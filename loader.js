;(function () {
  var currentScript = document.currentScript;
  var baseUrl = currentScript && currentScript.src ? new URL(currentScript.src) : null;
  if (!baseUrl) return;

  baseUrl.pathname = baseUrl.pathname.replace(/[^/]*$/, "main.js");
  baseUrl.search = "t=" + Date.now();

  var script = document.createElement("script");
  script.async = true;
  script.src = baseUrl.href;
  script.crossOrigin = "anonymous";
  script.referrerPolicy = "strict-origin-when-cross-origin";
  document.head.appendChild(script);
}());
