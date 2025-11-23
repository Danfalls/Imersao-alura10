let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("input[type='text']");
let tituloPrincipal = document.querySelector("#titulo-principal");
let initialContent = document.querySelector("#initial-content");

let dados = [];

async function Iniciarbusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("Data.json");
            dados = await resposta.json();
            // Ordena os dados pela data de criação (do mais antigo para o mais novo)
            dados.sort((a, b) => a.data_criacao - b.data_criacao);
        } catch (error) {
            console.error("Erro ao buscar os dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    // Remove a tela inicial na primeira busca
    if (initialContent) {
        tituloPrincipal.style.cursor = 'pointer'; // Adiciona cursor de clique ao título
        document.body.classList.remove('initial-view');
        initialContent.remove();
        initialContent = null; // Garante que não tente remover de novo
    }

    const termoBusca = inputBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );


    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Mais informações</a>
        `;
        cardContainer.appendChild(article);
    }
}

function voltarAoInicio() {
    // Só executa se não estiver na tela inicial
    if (!document.body.classList.contains('initial-view')) {
        document.body.classList.add('initial-view'); // Adiciona a classe para centralizar o header
        inputBusca.value = ""; // Limpa o campo de busca
        cardContainer.innerHTML = ""; // Limpa os resultados
        tituloPrincipal.style.cursor = 'default'; // Remove o cursor de clique do título

        // Recria o elemento #initial-content que foi removido
        const main = document.querySelector('main');
        const newInitialContent = document.createElement('div');
        newInitialContent.id = 'initial-content';
        main.insertBefore(newInitialContent, cardContainer);
        initialContent = newInitialContent; // Atualiza a referência global
    }
}

// Adiciona evento para buscar ao pressionar "Enter"
inputBusca.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        Iniciarbusca();
    }
});