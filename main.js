function logout(elemento){
  elemento.innerText = 'Sesion Iniciada';
}

function destroy_el(elemento){
  elemento.remove();
}

let boton = document.getElementById("botoncontador");
let boton2 = document.getElementById("contador");

var clics = 0;

boton.addEventListener("click",function(){
  clics++;
  boton2.textContent = clics + " Likes";
});