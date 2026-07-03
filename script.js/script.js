// Função para somar os dois números
function somar() {
    // Pega os valores dos inputs
    const num1 = document.getElementById("numero1").value;
    const num2 = document.getElementById("numero2").value;

    // Converte para número e trata campos vazios
    const valor1 = Number(num1) || 0;
    const valor2 = Number(num2) || 0;

    // Faz a soma
    const soma = valor1 + valor2;

    // Mostra o resultado no <h2>
    document.getElementById("resultado").textContent = "Resultado: " + soma;
}
