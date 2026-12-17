// Si la página se abrió con ?cid=<código> (por ejemplo desde una respuesta en
// un foro), ese código reemplaza al utm_source del enlace a Google Play. Así
// el informe de adquisiciones de Play sabe, en total y sin identificar a
// nadie, de dónde vino la instalación.
(function () {
  var m = /[?&]cid=([a-z0-9_]{1,40})(?:&|$)/.exec(location.search);
  if (!m) return;
  var links = document.querySelectorAll('a[href^="https://play.google.com/store/apps/details"]');
  for (var i = 0; i < links.length; i++) {
    var u = new URL(links[i].href);
    u.searchParams.set("referrer", "utm_source=" + m[1]);
    links[i].href = u.toString();
  }
})();
