
let musica = document.getElementById("audio");
let body = document.querySelector("body");


musica.src = "audios/malbec.mp3";

setTimeout(function() {
    musica.play();
}, 500);