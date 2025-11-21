// Este código deve estar no arquivo 'redacao_view.js'

// Prefixo automático (Mantido para consistência)
const prefix = window.location.hostname.includes("github.io") ? "/reda-es/" : "";

// 1. Ajustar botão voltar
document.getElementById("voltar").href = `${prefix}index.html`;

// 2. Pegar ID da redação da URL
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

// 3. Recuperar lista do localStorage
const redacoes = JSON.parse(localStorage.getItem("redacoes"));

const t = document.getElementById("titulo");
const p = document.getElementById("texto");

// 4. Exibir ou mensagem de erro
if (!redacoes || redacoes.length === 0 || id === null || id < 0 || id >= redacoes.length) {
    t.textContent = "Redação não encontrada";
    p.textContent = "Verifique o link ou se o JavaScript está habilitado.";
} else {
    // Exibe o título e texto da redação correta
    t.textContent = redacoes[id].titulo;
    p.textContent = redacoes[id].texto;
}