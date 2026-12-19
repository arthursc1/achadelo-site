// Achadelo — faixa de cupom no topo da vitrine.
//
// Só aparece quando `dados/cupons.json` tem cupons capturados HOJE (data em
// São Paulo, mesma regra de scripts/cupons.py): cupom de Telegram vale só pelo
// dia em que foi capturado. Sem cupom do dia, nada é desenhado.
(async () => {
  function hojeBr() {
    try {
      return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(new Date());
    } catch {
      const agora = new Date();
      const mes = String(agora.getMonth() + 1).padStart(2, "0");
      const dia = String(agora.getDate()).padStart(2, "0");
      return `${agora.getFullYear()}-${mes}-${dia}`;
    }
  }

  function dataBr(iso) {
    const [ano, mes, dia] = String(iso).split("-");
    return `${dia}/${mes}/${ano}`;
  }

  let dados;
  try {
    const resposta = await fetch("dados/cupons.json", { cache: "no-store" });
    if (!resposta.ok) return;
    dados = await resposta.json();
  } catch {
    return; // sem dados, sem faixa — o resto do site segue normal
  }

  const cupons = Array.isArray(dados.cupons) ? dados.cupons : [];
  if (!cupons.length || dados.dia !== hojeBr()) return;

  const topo = document.querySelector("header.topo");
  if (!topo) return;

  const faixa = document.createElement("div");
  faixa.className = "faixa-cupom";
  faixa.setAttribute("role", "status");

  const caixa = document.createElement("div");
  caixa.className = "container";

  const link = document.createElement("a");
  link.href = "cupons.html";

  const quantidade = document.createElement("span");
  quantidade.className = "cod";
  quantidade.textContent = `${cupons.length} cupom${cupons.length > 1 ? "s" : ""}`;

  link.append("Cupons de hoje: ", quantidade, ` · ${dataBr(dados.dia)} → ver cupons`);

  caixa.appendChild(link);
  faixa.appendChild(caixa);
  topo.insertAdjacentElement("afterend", faixa);
})();
