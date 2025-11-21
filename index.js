// Prefixos: Centralizado e mantido para ambientes como o GitHub Pages
const prefix = window.location.hostname.includes("github.io") ? "/reda-es/" : "";

// Lista das 18 redações
const redacoes = [
    { titulo: "Redação 1", texto: "Texto da redação 1..." },
    { titulo: "Redação 2", texto: "Texto da redação 2..." },
    { titulo: "Redação 3", texto: "Texto da redação 3..." },
    { titulo: "Redação 4", texto: "Texto da redação 4..." },
    { titulo: "Redação 5", texto: "Texto da redação 5..." },
    { titulo: "Redação 6", texto: "Texto da redação 6..." },
    { titulo: "Redação 7", texto: "Texto da redação 7..." },
    { titulo: "Redação 8", texto: "Texto da redação 8..." },
    { titulo: "Redação 9", texto: "Texto da redação 9..." },
    { titulo: "Redação 10", texto: "Texto da redação 10..." },
    { titulo: "Redação 11", texto: "Texto da redação 11..." },
    { titulo: "Redação 12", texto: "Texto da redação 12..." },
    { titulo: "Redação 13", texto: "Texto da redação 13..." },
    { titulo: "Redação 14", texto: "Texto da redação 14..." },
    { titulo: "Redação 15", texto: "Texto da redação 15..." },
    { titulo: "Redação 16", texto: "Texto da redação 16..." },
    { titulo: "Redação 17", texto: "Texto da redação 17..." },
    { titulo: "Redação 18", texto: "Texto da redação 18..." }
];

const container = document.getElementById("redacoes");
const fragment = document.createDocumentFragment(); // Para melhor performance

// Gerar os cartões
redacoes.forEach((r, index) => {
    const cardLink = document.createElement('a');
    cardLink.className = 'card';
    cardLink.href = `${prefix}redacao.html?id=${index}`;
    
    // Usamos innerHTML apenas uma vez por cartão, o que é eficiente
    cardLink.innerHTML = `
        <h3>${r.titulo}</h3>
        <p>Clique para abrir</p>
    `;
    
    fragment.appendChild(cardLink);
});

container.appendChild(fragment); // Adiciona todos os cartões de uma vez ao DOM

// Salvar no localStorage. Isso é necessário para que a página redacao.html
// consiga recuperar o conteúdo da redação.
localStorage.setItem("redacoes", JSON.stringify(redacoes));