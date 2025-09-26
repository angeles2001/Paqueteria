/***Validar los datos despues de enviar*/

let formulario=document.querySelector("#formulario");
formulario.addEventListener('submit',function(event){
    event.preventDefault(); //Preiene la acción predeterminada del formulario 
    //Aqui puedes enviar el formulario manualmente o realizar otras acciones 

    let servicio=document.querySelectorAll(".circulo");
    let servicioSeleccionado;
   for(let i=0;i<servicio.length;i++){
    if(servicio[i].checked){
        servicioSeleccionado=servicio[i].value;
    }
   }

   let nombre=document.querySelector("#nombre").value;
   let apellido=document.querySelector("#apellido").value;
   let telefono=document.querySelector("#telefono").value;
   let email=document.querySelector("#email").value;
   let mensaje=document.querySelector("#mensaje").value;
   
   

    /**Validar nombre**/

    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre.trim())){
        //significa que hay un error o esta vacio
        let labelNombre=document.querySelector("#nombre");//label
        labelNombre.classList.add("error");
        let msn=document.querySelector("#errorN");
        msn.innerHTML="El nombre es requerido, y no debe contener números";
        hayError=true;
    }

    /**Validar email**/

    if (!email.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/)){
        let labelEmail=document.querySelector("#email");
        labelEmail.classList.add("error");
        let msn=document.querySelector("#errorE");
        msn.innerHTML="El email es incorrecto, escriba bien los caracteres";
        hayError=true;
    }

    /**Validar telefono**/

    if (!telefono.match(/^\d{9}$/)){
        let labelTelefono=document.querySelector("#telefono");
        labelTelefono.classList.add("error");
        let msn=document.querySelector("#errorT");
        msn.innerHTML="El número de teléfono debe contener 9 dígitos"
        hayError=true;
    }


    })