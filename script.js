const botao = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

botao.addEventListener("click", function() {
    contato.textContent = "dudarodriguesss088@gmail.com";
    botao.textContent = "Contato exibido";
});