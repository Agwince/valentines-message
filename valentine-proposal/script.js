// 1. Runaway Button Logic (The Trap)
function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.glass-container');
    
    // Get dimensions to ensure button stays within glass card
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// 2. Accept Love & Send WhatsApp
function acceptLove() {
    // Hide the question/buttons to clean up the screen
    document.querySelector('.interaction-zone').style.display = 'none';
    document.querySelector('.slider-frame').style.display = 'none';
    
    // Show the success message
    const successMsg = document.getElementById('success-message');
    successMsg.classList.remove('hidden');
    
    // Change Title to celebrate
    document.querySelector('.title').innerText = "She Said Yes! ❤️";
    document.querySelector('.subtitle').innerText = "Best decision ever.";
    
    // Launch Confetti Explosion
    startConfetti();
    
    // --- WHATSAPP REDIRECT ---
    setTimeout(() => {
        // Your Phone Number
        const phoneNumber = "254758275510";
        
        // The message SHE will send YOU
        const message = "Hey! It's Andeso. I just saw the website and I said YES to being your Valentine! ❤️🌹";
        
        // Create the link
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Open WhatsApp
        window.location.href = url;
    }, 5000); // Waits 5 seconds before opening WhatsApp
}

// --- CONFETTI LOGIC (Standard Code) ---
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createParticle() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height, 
        size: Math.random() * 8 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1
    };
}

function startConfetti() {
    for (let i = 0; i < 300; i++) {
        particles.push(createParticle());
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, index) => {
        p.y += p.speedY;
        p.x += p.speedX;
        
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        
        if (p.y > canvas.height) {
            particles[index] = createParticle();
        }
    });
    
    requestAnimationFrame(animateConfetti);
}