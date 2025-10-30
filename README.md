# 📈 Painel de Cotações

Um painel simples que exibe as cotações atuais do Dólar (USD), Euro (EUR) e Bitcoin (BTC) em Reais (BRL).

Este projeto foi criado para demonstrar o consumo de uma API pública (AwesomeAPI) utilizando JavaScript moderno (async/await e Fetch API), com uma interface limpa criada com HTML5 e CSS3.

## ✨ Funcionalidades

* **Cotações em Tempo Real:** Busca os valores mais recentes das moedas.
* **Interface Limpa:** Apresenta os valores em "cartões" (cards) com layout responsivo (usando Flexbox).
* **Cliente-Side Puro:** Todo o código (HTML, CSS, JS) é executado diretamente no navegador, sem necessidade de um back-end.

## 🚀 Tecnologias Utilizadas

* **HTML5:** Para a estrutura semântica da página.
* **CSS3:** Para a estilização, utilizando Flexbox para o layout.
* **JavaScript (ES6+):** Para a lógica da aplicação, incluindo:
    * `async / await` para lidar com requisições assíncronas.
    * `fetch()` para consumir a API.
    * `DOM Manipulation` para atualizar os valores na página.
* **API:** [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas) (Endpoint de cotações).

## 🖥️ Como Executar

Como este é um projeto puramente front-end, não é necessária nenhuma instalação complexa.

1.  Clone este repositório:
    ```bash
    git clone [https://github.com/Fabricio-Queiroz/painel-cotacoes.git](https://github.com/Fabricio-Queiroz/painel-cotacoes.git)
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd painel-cotacoes
    ```
3.  Abra o arquivo `index.html` no seu navegador de preferência.