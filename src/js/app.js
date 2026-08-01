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

document.addEventListener("DOMContentLoaded", function () {
  preencherDataDeHoje();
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

function validarServico(nomeServico, valorServico) {
  nomeServico = nomeServico.trim();

  if (nomeServico === "") {
    alert("Por favor, preencha o nome do serviço.");
    return false;
  } else if (nomeServico.toLowerCase() === "outros") {
    alert("Por favor, preencha o nome do serviço personalizado.");
    return false;
  } else if (nomeServico.length < 3) {
    alert("O nome do serviço deve ter pelo menos 3 caracteres.");
    return false;
  } else if (nomeServico.length > 50) {
    alert("O nome do serviço deve ter no máximo 50 caracteres.");
    return false;
  }

  if (valorServico < 0) {
    alert("O valor do serviço não pode ser negativo.");
    return false;
  } else if (valorServico === "") {
    alert("Por favor, preencha o valor do serviço.");
    return false;
  } else if (isNaN(valorServico)) {
    alert("O valor do serviço deve ser um número.");
    return false;
  } else if (valorServico > 20000) {
    alert("O valor do serviço não pode ser maior que R$ 20.000,00.");
    return false;
  }
  return true;
}

function adicionarServico() {
  const valorServico = document.querySelector(".js-input-valor-servico").value;
  const nomeServico = document.querySelector(".js-input-nome-servico").value;

  let nomeDefinitivo;

  if (nomeServico.toLowerCase() === "outros") {
    nomeDefinitivo = document.querySelector(
      ".js-input-nome-servico-personalizado",
    ).value;
  } else {
    nomeDefinitivo = nomeServico;
  }

  if (!validarServico(nomeDefinitivo, valorServico)) {
    return;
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
  atualizarResumoServicos();
  document.getElementById("new-service-card").classList.add("hidden");
  document.getElementById("add-service-trigger").classList.remove("hidden");
}

function removeService(btn) {
  btn.closest(".flex.items-center.justify-between").remove();
  updateServiceTotals();
}

function atualizarResumoServicos() {
  let total = 0;
  for (i = 0; i < servicos.length; i++) {
    total += parseFloat(servicos[i].valor);
  }

  let quantidade;

  if (servicos.length === 1) {
    quantidade = "1 serviço adicionado";
  } else if (servicos.length > 1) {
    quantidade = `${servicos.length} serviços adicionados`;
  }

  let totalFormatado =
    total === 0 || isNaN(total) || total === null || total === undefined
      ? "R$ 0,00"
      : formatarMoeda(total);

  return {
    total: (document.getElementById("total-servicos").textContent =
      totalFormatado),
    quantidade: (document.getElementById("quantidade-servicos").textContent =
      quantidade),
  };
}

// function preencherDataDeHoje() {
//   // alert("Preenchendo a data de hoje no campo de data."); 
//   const campoData = document.getElementById("dataServico");

//   const hoje = new Date();

//   const ano = hoje.getFullYear();
//   const mes = String(hoje.getMonth() + 1).padStart(2, "0");
//   const dia = String(hoje.getDate()).padStart(2, "0");

//   // TEM QUE SER ESSE FORMATO AQUI (com traços e Ano primeiro):
//   const dataFormatada = `${ano}-${mes}-${dia}`;

//   campoData.value = dataFormatada;
// }


document.addEventListener("DOMContentLoaded", function() {
  alert("PASSO 1: O HTML carregou e chamou a função!");

  const campoData = document.getElementById("dataServico");

  // Verifica se o JavaScript realmente encontrou o input
  if (campoData === null) {
    alert("PASSO 2 (ERRO): O campo 'dataServico' não foi encontrado! Ele está dentro de algum modal ou carregando depois?");
    return; // Para o código aqui
  } else {
    alert("PASSO 2 (SUCESSO): O campo foi encontrado no HTML!");
  }

  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  const dataFormatada = `${ano}-${mes}-${dia}`;

  alert("PASSO 3: A data gerada foi: " + dataFormatada);

  // Tenta injetar o valor
  campoData.value = dataFormatada;

  // Verifica se o campo aceitou o valor
  if (campoData.value === "") {
    alert("PASSO 4 (ERRO): O campo recusou a data! Verifique se o type do input é realmente 'date'.");
  } else {
    alert("PASSO 4 (SUCESSO): O campo aceitou o valor!");
  }
});