// Gerador de Frases - JavaScript
// Code by: Milenna Feijó

// Variável para armazenar o botão de nova citação

const newQuoteBtn = document.getElementById('new-quote-btn');

// base URL da API de citações

const baseUrl = 'https://api.adviceslip.com/advice';

// Função para buscar uma nova citação da API

 async function fetchQuote() {
    const response = await fetch(baseUrl);

    if (!response.ok) {
        throw new Error('Failed to fetch quote');
    }
    const data = await response.json();
    return data;
}

// Função para carregar e renderizar a citação

const carregarFrase = async () => {

    renderQuote('Loading quote...', false);

    try {
        const data = await fetchQuote();

        renderQuote(`"${data.slip.advice}"`, true);

    } catch (error) {
        renderQuote('Failed to fetch quote. Please try again.', false);
    }
};

// Função para renderizar a citação no DOM

const renderQuote = (quote) => {
    const quoteText = document.getElementById('quote');
   
    quoteText.textContent = quote;
   
};

// Chamar a função para carregar a citação inicial

carregarFrase();

// Adicionar evento de clique ao botão para carregar uma nova citação

newQuoteBtn.addEventListener('click', () => {
    carregarFrase();
});




