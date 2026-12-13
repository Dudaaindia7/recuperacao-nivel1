const botao = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

botao.addEventListener("click", function() {
    contato.textContent = "dudarodriguesss088@gmail.com";
    botao.textContent = "Contato exibido";
});
document.getElementById("calcular").addEventListener("click", function() {
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);

    const media = (nota1 + nota2) / 2;
    const situacao = media >= 6 ? "Aprovado" : "Reprovado";

    document.getElementById("resultado").textContent =
        "Média: " + media.toFixed(2) + " - " + situacao;
});