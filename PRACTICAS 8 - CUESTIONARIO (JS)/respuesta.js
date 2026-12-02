let nombre = localStorage.getItem("nombreDuki");
let puntaje = Number(localStorage.getItem("puntajeDuki"));

document.getElementById("nombre").textContent =
    "Participante: " + (nombre || "Sin nombre");

document.getElementById("puntaje").textContent =
    "Tu puntaje es: " + puntaje + " / 10";

let musica = document.getElementById("audio");
let body = document.querySelector("body");

if (puntaje > 7) {

    musica.src = "audios/goteo.mp3";

}
else if (puntaje >= 4 && puntaje <= 7) {

    musica.src = "audios/shedont.mp3";

}
else {

    musica.src = "audios/barro.mp3";

}

setTimeout(function() {
    musica.play();
}, 500);
