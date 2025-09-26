
let mensaje=document.querySelector(".msn");
let boton=document.querySelector("#consultar");
boton.addEventListener("click",()=>{
    let seguimiento=document.querySelector("#seguimiento").value;
    mensaje.innerHTML="";
    if(seguimiento=="" || seguimiento.length!=10){
        mensaje.innerHTML="El código debe tener 10 dígitos";
    }else if(seguimiento.substr(0,3)!="USP" && seguimiento.substr(0,3)!="usp"){
        mensaje.innerHTML="El código debe comenzar por USP";
    }else{
        let hoy=new Date();
        let year=hoy.getFullYear();
        let month=String(hoy.getMonth()+1).padStart(2,0);
        let day=String(hoy.getDate()+2).padStart(2,0);
        let fecha=day+"/"+month+"/"+year;
        mensaje.innerHTML="El paquete llegará el "+fecha;
    }
})