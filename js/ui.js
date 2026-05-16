// ui.js
// Manipulação DOM (funções globais)
function mostrarResultado(valor, unidade) {
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = `Emissão estimada: ${valor} ${unidade} de CO₂`;
}
function limparResultado() {
    document.getElementById('result').textContent = '';
}