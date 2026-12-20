// Achadelo — faixa de cupom no topo da vitrine.
//
// Lê `dados/cupons.json` (escrito por scripts/gerar-cupons.py). A faixa aparece
// quando há **cupom em destaque** (o do painel de afiliados, que não expira com o
// dia) ou **cupons capturados HOJE** (dia em São Paulo, mesma regra de
// scripts/cupons.py: cupom de Telegram vale só pelo dia em que foi capturado).
// Sem destaque e sem cupom do dia, nada é desenhado.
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
  const hoje = dados.dia === hojeBr() ? cupons : [];
  const destaque = dados.destaque && dados.destaque.codigo ? dados.destaque : null;
  if (!hoje.length && !destaque) return;

  const topo = document.querySelector("header.topo");
  if (!topo) return;

  const faixa = document.createElement("div");
  faixa.className = "faixa-cupom";
  faixa.setAttribute("role", "status");

  const caixa = document.createElement("div");
  caixa.className = "container";

  const link = document.createElement("a");
  link.href = "cupons.html";

  const cod = (texto) => {
    const el = document.createElement("span");
    el.className = "cod";
    el.textContent = texto;
    return el;
  };

  if (destaque) {
    link.append("Cupom: ", cod(destaque.codigo), ` ${destaque.desconto} no ${destaque.loja}`);
  }
  if (hoje.length) {
    const plural = `cupom${hoje.length > 1 ? "s" : ""} de hoje`;
    if (destaque) {
      link.append(" + ", cod(String(hoje.length)), ` ${plural} (${dataBr(dados.dia)})`);
    } else {
      link.append("Cupons de hoje: ", cod(`${hoje.length} ${plural}`), ` · ${dataBr(dados.dia)}`);
    }
  }
  link.append(" → ver cupons");

  caixa.appendChild(link);
  faixa.appendChild(caixa);
  topo.insertAdjacentElement("afterend", faixa);
})();
