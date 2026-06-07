window.addEventListener('DOMContentLoaded', () => {
    const scene = document.getElementById('bookScene');
    const sheet1 = document.getElementById('sheet1');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const popContainer = document.getElementById('pop-container');

    const popEmojis = ['🎈', '🎉', '✨', '🎂', '🥳', '💖'];

    function createPopEffect() {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'pop-particle';
            particle.textContent = popEmojis[Math.floor(Math.random() * popEmojis.length)];
            
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.setProperty('--random-x', (Math.random() * 200 - 100) + 'px');
            particle.style.animationDelay = (Math.random() * 0.2) + 's';
            
            popContainer.appendChild(particle);
            setTimeout(() => { particle.remove(); }, 1900);
        }
    }

    // Handles Opening the card (Flipping Sheet 1 left)
    nextBtn.addEventListener('click', () => {
        sheet1.classList.add('flipped');
        scene.classList.add('shifted');
        nextBtn.disabled = true;
        prevBtn.disabled = false;
        createPopEffect();
    });

    // Handles Closing the card (Flipping Sheet 1 right)
    prevBtn.addEventListener('click', () => {
        sheet1.classList.remove('flipped');
        scene.classList.remove('shifted');
        nextBtn.disabled = false;
        prevBtn.disabled = true;
    });
});