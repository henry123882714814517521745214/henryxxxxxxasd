const lyrics = [
    { top: "Fly me to the moon", bottom: "And let me play" },
    { top: "Among the stars", bottom: "Let me see" },
    { top: "What spring is like", bottom: "On Jupiter and Mars" }
];

let index = 0;

function startPage() {
    // Quitar pantalla negra
    document.getElementById('entry-screen').classList.add('fade-out');
    
    // Iniciar video y música
    const video = document.getElementById('bg-video');
    const music = document.getElementById('bg-music');
    
    video.muted = false; // Quitar mute al video si tiene audio
    video.play();
    music.play();

    // Iniciar cambio de letras
    setInterval(changeLyrics, 4000); 
}

function changeLyrics() {
    index = (index + 1) % lyrics.length;
    
    const topEl = document.getElementById('lyric-text');
    const bottomEl = document.getElementById('lyric-bottom');

    // Aplicar clase de desvanecimiento
    topEl.style.opacity = 0;
    bottomEl.style.opacity = 0;

    setTimeout(() => {
        topEl.innerText = lyrics[index].top;
        bottomEl.innerText = lyrics[index].bottom;
        topEl.style.opacity = 1;
        bottomEl.style.opacity = 1;
    }, 500);
}