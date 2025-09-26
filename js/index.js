//Ejemplo de leer un JSon en JavaScript
//1. fetch-> permite cargar el archivo JSon
fetch("tarifas.json").then(response=>response.json())//Convertimos la respuesta en formato JSon para leerlo
.then(data=>{//en este punto tengo los datos para manipularlos
//guardar las tarifas en una constante
const tarifas=data.tarifas;

//conectamos con el HTML para crear los elementos
let zonaSelect=document.querySelector("#origen");
let pesoSelect=document.querySelector("#peso");
let resultado=document.querySelector("#resultadoSelect");

//llenar el primer desplegable destino
//Para ello recorre las claves objeto (local, provincia,...)
Object.keys(tarifas).forEach(zona=>{
    let option=document.createElement("option");
    option.value=zona;
    option.textContent=zona;
    zonaSelect.appendChild(option);
})

//Evento cuando se cambia la zona
zonaSelect.addEventListener("change",()=>{
    //limpiar desplegable del paso
    pesoSelect.innerHTML="Seleccione un peso";
    //Obtemos los pesos disponibles según la zona elegida
    let pesos=Object.keys(tarifas[zonaSelect.value]);
    //Recorremos los pesos desponibles para crear los options 
    pesos.forEach(peso=>{
        let option=document.createElement("option");
        option.value=peso;
        option.textContent=peso;
        pesoSelect.appendChild(option);//Insertamos las opciones dinámicamente
    });
});

//Cuando estos desplegables se activen, muestre en la linea de resultado la tarifa correspondiente
pesoSelect.addEventListener("change",()=>{
    //buscamos el precio
    let precio=tarifas[zonaSelect.value][pesoSelect.value];
    resultado.innerHTML=" Precio: "+precio;
})
})


