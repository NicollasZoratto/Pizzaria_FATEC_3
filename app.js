// ================================================================
// app.js - Arquivo JavaScript da Pizzaria Fatec
// Manipula carrinho, calcula totais, controla modal e salva no localStorage
// ================================================================

// CHAVE DE ARMAZENAMENTO: String padrão usada para identificar os dados no LocalStorage
const LOCAL_STORAGE_KEY = "carrinho_pizzaria_fatec";

// Estado global da aplicação: Tenta carregar dados existentes ou inicia vazio
let carrinho = carregarCarrinhoDoLocalStorage();

// Seletores do Cardápio e do Carrinho
const botoes = document.querySelectorAll(".botao-pedir");
const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total");
const btnFinalizar = document.getElementById("btn-finalizar");

// Seletores do Modal
const modal = document.getElementById("modal-pedido");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const btnConfirmarPedido = document.getElementById("btn-confirmar-pedido");
const resumoItens = document.getElementById("resumo-itens");
const resumoQtd = document.getElementById("resumo-qtd");
const resumoTotal = document.getElementById("resumo-total");

// ================================================================
// FUNÇÕES DO LOCALSTORAGE (REQUISITO DA ATIVIDADE 3)
// ================================================================

/**
 * Busca os dados convertidos de String para Objeto dentro do LocalStorage
 * @returns {Array} Retorna o array de itens salvo ou um array vazio []
 */
function carregarCarrinhoDoLocalStorage() {
  const dadosSalvos = localStorage.getItem(LOCAL_STORAGE_KEY);

  // Se encontrou dados no navegador, converte o texto JSON de volta para array
  if (dadosSalvos) {
    try {
      return JSON.parse(dadosSalvos);
    } catch (erro) {
      console.error("Erro ao converter dados do localStorage:", erro);
      return []; // Retorno de segurança caso o JSON esteja corrompido
    }
  }

  return []; // Se não tiver nada salvo, inicia um carrinho limpo
}

/**
 * Converte o estado atual do array carrinho para JSON e salva no navegador
 */
function salvarCarrinhoNoLocalStorage() {
  // Transforma o array de objetos em uma String JSON estruturada
  const jsonString = JSON.stringify(carrinho);

  // Grava de forma persistente no armazenamento local do navegador
  localStorage.setItem(LOCAL_STORAGE_KEY, jsonString);
}

// ================================================================
// FUNÇÕES DE GERENCIAMENTO DO CARRINHO E INTERFACE
// ================================================================

/**
 * Atualiza visualmente a lista do carrinho na tela e soma o total.
 */
function atualizarCarrinho() {
  listaCarrinho.innerHTML = "";
  let soma = 0;

  carrinho.forEach((item) => {
    soma += item.preco;

    const li = document.createElement("li");
    li.classList.add("item-carrinho");

    const spanTexto = document.createElement("span");
    spanTexto.textContent = `${item.sabor} — R$ ${item.preco.toFixed(2).replace(".", ",")}`;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.classList.add("botao-remover");
    botaoRemover.dataset.id = item.id;

    botaoRemover.addEventListener("click", function () {
      removerItem(item.id);
    });

    li.appendChild(spanTexto);
    li.appendChild(botaoRemover);
    listaCarrinho.appendChild(li);
  });

  totalCarrinho.textContent = `Total: R$ ${soma.toFixed(2).replace(".", ",")}`;
}

/**
 * Remove o item correspondente ao id enviado e atualiza a persistência
 */
function removerItem(idParaRemover) {
  carrinho = carrinho.filter((item) => item.id !== idParaRemover);

  // Salva o novo estado atualizado (sem o item removido) no localStorage
  salvarCarrinhoNoLocalStorage();

  atualizarCarrinho();
}

// ================================================================
// FUNÇÕES DO MODAL
// ================================================================

function abrirModal() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio! Adicione pelo menos uma pizza.");
    return;
  }

  resumoItens.innerHTML = "";
  let somaFinal = 0;

  carrinho.forEach((item) => {
    somaFinal += item.preco;

    const li = document.createElement("li");
    li.classList.add("item-resumo");
    li.innerHTML = `
            <span>🍕 ${item.sabor}</span>
            <strong>R$ ${item.preco.toFixed(2).replace(".", ",")}</strong>
        `;
    resumoItens.appendChild(li);
  });

  resumoQtd.textContent = carrinho.length;
  resumoTotal.textContent = `R$ ${somaFinal.toFixed(2).replace(".", ",")}`;
  modal.style.display = "flex";
}

function fecharModal() {
  modal.style.display = "none";
}

function confirmarPedido() {
  alert(
    "Pedido confirmado com sucesso! Suas pizzas já estão sendo preparadas. 🍕🔥",
  );

  // Limpa o carrinho na memória da aplicação
  carrinho = [];

  // Limpa os dados salvos no LocalStorage para que o carrinho não reapareça no próximo F5
  localStorage.removeItem(LOCAL_STORAGE_KEY);

  atualizarCarrinho();
  fecharModal();
}

// ================================================================
// CONFIGURAÇÃO DOS EVENTOS (LISTENERS)
// ================================================================

// Ouvinte para os botões do cardápio "Pedir Agora"
botoes.forEach((botao) => {
  botao.addEventListener("click", function (event) {
    event.preventDefault();

    let sabor = this.dataset.sabor;
    let preco = Number(this.dataset.preco);

    let pedido = {
      id: Date.now() + Math.random(),
      sabor: sabor,
      preco: preco,
    };

    carrinho.push(pedido);

    // Salva o novo estado com o item recém-adicionado no localStorage
    salvarCarrinhoNoLocalStorage();

    atualizarCarrinho();
  });
});

// Ouvintes para o controle do Modal
btnFinalizar.addEventListener("click", abrirModal);
btnFecharModal.addEventListener("click", fecharModal);
btnConfirmarPedido.addEventListener("click", confirmarPedido);

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    fecharModal();
  }
});

// ================================================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ================================================================
// Força a renderização inicial caso já existam dados carregados do localStorage
atualizarCarrinho();
