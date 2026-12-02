
let musica = document.getElementById("audio");
let body = document.querySelector("body");

musica.src = "audios/ameri.mp3";

setTimeout(function() {
    musica.play();
}, 500);


let boton = document.getElementById("botonenviar");

boton.addEventListener("click", function(event) {

    event.preventDefault();

    let puntaje = 0;

    if (document.getElementById("aceptar1").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar2").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar3").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar4").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar5").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar6").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar7").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar8").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar9").checked) {
        puntaje++;
    }

    if (document.getElementById("aceptar10").checked) {
        puntaje++;
    }

    let nombre = document.getElementById("nombre").value;

    localStorage.setItem("puntajeDuki", puntaje);
    localStorage.setItem("nombreDuki", nombre);

    musica.pause();

    window.location.href = "respuesta.html";

});
