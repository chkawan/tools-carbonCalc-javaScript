// app.js
// Inicialização e eventos
document.getElementById('carbonForm').addEventListener('submit', function(e) {
    e.preventDefault();
    limparResultado();
    const distancia = parseFloat(document.getElementById('distance').value);
    const tipoVeiculo = document.getElementById('vehicle').value;
    if (isNaN(distancia) || distancia < 0) {
        mostrarResultado('Valor inválido', '');
        return;
    }
    const resultado = calcularCO2(distancia, tipoVeiculo);
    mostrarResultado(resultado, CO2_CONSTANTS.unidade);
});