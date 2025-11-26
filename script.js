document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let motivo = document.getElementById("motivo").value;

    if (nombre === "" || correo === "" || motivo === "") {
        document.getElementById("mensaje").innerText = "Todos los campos son obligatorios.";
        document.getElementById("mensaje").style.color = "red";
    } else {
        document.getElementById("mensaje").innerText = "Formulario enviado correctamente. ¡Gracias!";
        document.getElementById("mensaje").style.color = "green";
    }
});
