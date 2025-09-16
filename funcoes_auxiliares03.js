function CalculoAliquota(salariobruto, beneficios) {
  let salarioLiquido;

  if (salariobruto >= 0 && salariobruto <= 1100) {
    salarioLiquido = salariobruto - (salariobruto * 0.05) + beneficios;
    return salarioLiquido;

  } else if (salariobruto > 1100 && salariobruto < 2500) {
    salarioLiquido = salariobruto -  (salariobruto * 0.1) + beneficios;
    return salarioLiquido;

  } else if (salariobruto > 2500) {
    salarioLiquido = salariobruto - (salariobruto * 0.15) + beneficios;
    return salarioLiquido;

  } else {
    return ('dado inválido');
  }

}
function print(texto) {
  console.log(texto)

}

module.exports = { CalculoAliquota, print }