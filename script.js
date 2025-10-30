// A função 'document.addEventListener' garante que o código só
// será executado depois que a página HTML for totalmente carregada.
document.addEventListener('DOMContentLoaded', () => {
    
    // Este é o 'endpoint' da API que vamos consultar.
    const API_URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL';

    // 1. AQUI NÓS DEFINIMOS A FUNÇÃO (com 'async' na frente)
    async function buscarDadosDaAPI() {
        // 2. O 'try...catch' VAI DENTRO DELA
        try {
            // O 'await' agora funciona, pois está dentro de uma 'async function'
            const response = await fetch(API_URL);
            
            if (!response.ok) {
                throw new Error('Erro ao buscar dados: ' + response.statusText);
            }
            
            const data = await response.json();

            // Chamamos a outra função para atualizar o HTML
            atualizarCotacoes(data);

        } catch (error) {
            console.error('Falha na requisição da API:', error);
            alert('Não foi possível carregar as cotações. Verifique sua conexão.');
        }
    } // <-- A FUNÇÃO 'buscarDadosDaAPI' TERMINA AQUI

    // 3. AGORA NÓS CHAMAMOS A FUNÇÃO PARA EXECUTAR
    buscarDadosDaAPI();


    // 4. A SEGUNDA FUNÇÃO (que atualiza o HTML)
    function atualizarCotacoes(data) {
        
        const dolar = data.USDBRL.bid;
        const euro = data.EURBRL.bid;
        const bitcoin = data.BTCBRL.bid;
     
        document.getElementById('dolar-bid').textContent = parseFloat(dolar).toFixed(2);
        document.getElementById('euro-bid').textContent = parseFloat(euro).toFixed(2);
        document.getElementById('btc-bid').textContent = parseFloat(bitcoin).toFixed(3);
    }

}); // <-- Chave final do 'DOMContentLoaded'