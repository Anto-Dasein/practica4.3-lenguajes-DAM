function cambiarImagen() {

    let productoElegido = document.getElementById("producto").value;

    if (productoElegido === "ordenador") {

        document.getElementById("imagen-pedido").src = "img/ordenador.jpg"

    } else if (productoElegido === "portatil") {

        document.getElementById("imagen-pedido").src = "img/portatil.jpg"

    } else if (productoElegido === "tablet") {

        document.getElementById("imagen-pedido").src = "img/tablet.jpg"

    }
}


function validar(event) {
    event.preventDefault();

    let errores = "";

    let caracteresMinimo = document.getElementById("input-usuario").value;

    let productoElegido = document.getElementById("producto").value;

    let checkboxMarcado = document.getElementById("checkbox").checked;

    if (caracteresMinimo.length < 5) {
        errores += "El usuario debe tener mínimo 5 caracteres. ";
        document.getElementById("input-usuario").focus();
    }

    if (productoElegido === "") {
        errores += "Debe elegir un producto. ";
    }

    if (!checkboxMarcado) {
        errores += "Debes aceptar las condiciones. ";
    }
    

    document.getElementById("mensaje-errorh").textContent = errores;
}