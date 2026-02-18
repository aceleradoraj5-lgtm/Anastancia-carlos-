document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("sucesso").textContent =
    "Mensagem enviada com sucesso! Entrarei em contacto em breve.";
    this.reset();
});
