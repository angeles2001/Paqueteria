let boton = document.querySelector("#mostrar");
let imagen = document.querySelector("#paqueteria");
let mensaje = document.querySelector("#mensaje");

imagen.style.visibility = "visible";

boton.addEventListener("click", function () {
    if (imagen.style.visibility === "visible") {
        imagen.style.visibility = "hidden";
        mensaje.innerHTML = "Imagen Escondida";
        
    } else {
        imagen.style.visibility = "visible";
        mensaje.innerHTML="";
    }
})