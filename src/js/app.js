document.addEventListener("DOMContentLoaded", () => {
  const mensagem = document.getElementById("popup_inicial");

  if (mensagem) {
    setTimeout(() => {
      if (document.body.contains(mensagem)) {
        // 1. Injetamos as classes do Tailwind para animar e zerar a opacidade
        mensagem.classList.add(
          "transition-opacity",
          "duration-500",
          "opacity-0",
        );

        // 2. Colocamos um segundo timer só para esperar os 500ms da animação acabar
        setTimeout(() => {
          mensagem.remove();
        }, 500);
      }
    }, 3000);
  }
});

function formatarMoeda(valor) {
  valor = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
  return valor;
}

let servicos = [];

function adicionarNaListaDeServicos(servico) {
  servicos.push(servico);
  console.log(servicos);
}

function adicionarServico() {
  const valorServico = document.querySelector(".js-input-valor-servico").value;
  const nomeServico = document.querySelector(".js-input-nome-servico").value;

  let nomeDefinitivo;

  if (nomeServico === "Outros") {
    nomeDefinitivo = document.querySelector(
      ".js-input-nome-servico-personalizado",
    ).value;
  } else {
    nomeDefinitivo = nomeServico;
  }

  let servico = {
    nome: nomeDefinitivo,
    valor: valorServico,
  };

  let container = document.getElementById("service-summary-list");
  let molde = document.getElementById("molde-servico");

  let clone = molde.content.cloneNode(true);

  clone.querySelector(".js-exibicao-nome").textContent = nomeDefinitivo;
  clone.querySelector(".js-exibicao-valor").textContent =
    formatarMoeda(valorServico);

  container.appendChild(clone);
  adicionarNaListaDeServicos(servico);
  atualizarTotalServicos();
}

function removeService(btn) {
  btn.closest(".flex.items-center.justify-between").remove();
  updateServiceTotals();
}

function atualizarTotalServicos() {
  let total = 0;
  for (i = 0; i < servicos.length; i++) {
    total += parseFloat(servicos[i].valor);
  }
    document.getElementById("total-servicos").textContent = formatarMoeda(total);
}

function salvarServicos() {}
