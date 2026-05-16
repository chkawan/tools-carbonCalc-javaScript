// calculator.js
// Lógica de cálculos (funções globais)
function calcularCO2(distancia, tipoVeiculo) {
    const rota = routesData[tipoVeiculo];
    if (!rota) return 0;
    return +(distancia * rota.factor).toFixed(CO2_CONSTANTS.precisao);
}