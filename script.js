
document.querySelector('form').addEventListener('submit', function(e) {
    // Esto crea la lluvia de corazones
    for (let i = 0; i < 50; i++) {
        createHeart();
    }
    
    // Esperamos un momento para que vea los corazones antes de que la página se envíe
    const form = this;
    setTimeout(() => {
        form.submit();
    }, 2000); // 2 segundos de retraso
    
    e.preventDefault(); // Detiene el envío instantáneo para mostrar la animación
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Ponemos un corazón aleatorio
    const types = ['❤️', '💖', '💙', '✨']; // Incluí el azul por "Azulito"
    heart.innerText = types[Math.floor(Math.random() * types.length)];
    
    // Posición horizontal aleatoria
    heart.style.left = Math.random() * 100 + "vw";
    
    // Tiempo de caída aleatorio para que se vea natural
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    
    document.body.appendChild(heart);
    
    // Borrar el corazón después de que termine la animación
    setTimeout(() => {
        heart.remove();
    }, 5000);
}