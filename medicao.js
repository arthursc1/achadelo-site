/* Medição do site — Google Analytics 4.
   Carregado por todas as páginas (scripts/instrumentar-medicao.py põe a tag).
   Fica desligado enquanto site/medicao.json tiver "ativo": false: nada é baixado
   e nenhum cookie é criado.

   Além da contagem de página, registra o evento que importa ao Achadelo:
   clique no botão de saída para a loja (clique_afiliado, com a URL de destino).
*/
(function () {
  fetch("/medicao.json").then(function (r) { return r.json(); }).then(function (cfg) {
    if (!cfg.ativo || !cfg.ga4) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", cfg.ga4);
    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest && ev.target.closest("a");
      if (!a || !a.classList || !a.classList.contains("botao") || !a.href) return;
      gtag("event", "clique_afiliado", { link_url: a.href });
    });
  }).catch(function () {});
})();
