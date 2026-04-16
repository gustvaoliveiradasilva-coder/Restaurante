if (window.location.pathname.includes("index.html")) {
  window.onload = function() {
    alert("👋 Bem-vindo ao Restaurante Sabor & Arte!");
  };
}

function mostrarHistoria() {
  let historia = document.getElementById("historia");

  if (historia.style.display === "none") {
    historia.style.display = "block";
  } else {
    historia.style.display = "none";
  }
}

function verProduto(nome) {
  alert("Você selecionou: " + nome);
}

document.querySelector("formContato").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Mensagem enviada com sucesso!");
  this.reset();
});

