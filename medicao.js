/* Medição do site — Google Analytics 4.
   Carregado por todas as páginas (scripts/instrumentar-medicao.py põe a tag).
   Fica desligado enquanto site/medicao.json tiver "ativo": false: nada é baixado
   e nenhum cookie é criado.

   Além da contagem de página, registra os eventos que importam ao Achadelo:
   - clique_afiliado: saída para a loja por link de afiliado (a.botao externo);
   - clique_cupom: botão "Copiar e ir" de um cupom (código, loja e destino).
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
      var alvo = ev.target;
      if (!alvo || !alvo.closest) return;
      // botão de cupom ("Copiar e ir"): registra o cupom e a loja (e o destino, quando há)
      var botaoCupom = alvo.closest(".cupom-copiar");
      if (botaoCupom) {
        gtag("event", "clique_cupom", {
          codigo: (botaoCupom.dataset && botaoCupom.dataset.codigo) || "",
          loja: (botaoCupom.dataset && botaoCupom.dataset.loja) || "",
          link_url: (botaoCupom.dataset && botaoCupom.dataset.destino) || ""
        });
        return;
      }
      var a = alvo.closest("a");
      if (!a || !a.classList || !a.classList.contains("botao") || !a.href) return;
      if (a.host === window.location.host) return; // link interno não é saída de afiliado
      gtag("event", "clique_afiliado", { link_url: a.href });
    });
  }).catch(function () {});
})();
