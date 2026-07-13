function calcularJuros() {
    // Obtém os valores dos campos
    let capital = parseFloat(document.getElementById("capital").value);
    let taxa = parseFloat(document.getElementById("taxa").value);
    let tempo = parseFloat(document.getElementById("tempo").value);

    // Verifica se todos os campos foram preenchidos
    if (isNaN(capital) || isNaN(taxa) || isNaN(tempo)) {
        document.getElementById("resultado").innerHTML =
            "Por favor, preencha todos os campos.";
        return;
    }

    // Converte a taxa de porcentagem para decimal
    taxa = taxa / 100;

    // Fórmula dos juros compostos: M = C * (1 + i)^t
    let montante = capital * Math.pow((1 + taxa), tempo);
    let juros = montante - capital;

    // Exibe o resultado
    document.getElementById("resultado").innerHTML = `
        <p>Montante Final: <strong>R$ ${montante.toFixed(2)}</strong></p>
        <p>Juros Obtidos: <strong>R$ ${juros.toFixed(2)}</strong></p>
    `;
}