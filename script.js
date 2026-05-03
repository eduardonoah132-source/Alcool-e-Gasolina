function calcular() {
  let alcool = document.getElementById("alcool").value;
  let gasolina = document.getElementById("gasolina").value;
  let resultado = document.getElementById("resultado");

  resultado.classList.remove("d-none");

  if (!alcool) {
    resultado.innerHTML = "Preencha os valores do álcool!";
    resultado.style.background = "#f8d7da";
    resultado.style.color = "#721c24";
    return;
  }

  if (!gasolina) {
    resultado.innerHTML = "Preencha os valores da gasolina!";
    resultado.style.background = "#f8d7da";
    resultado.style.color = "#721c24";
    return;
  }

  alcool = parseFloat(alcool);
  gasolina = parseFloat(gasolina);

  let conta = alcool / gasolina;

  if (conta < 0.7) {
    resultado.innerHTML = "Melhor utilizar Álcool";
    resultado.style.background = "#d4edda";
    resultado.style.color = "#155724";
  } else {
    resultado.innerHTML = "Melhor utilizar Gasolina";
    resultado.style.background = "#d1ecf1";
    resultado.style.color = "#0c5460";
  }
}