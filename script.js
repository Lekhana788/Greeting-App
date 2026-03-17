class GreetingApp {
    constructor() {
        this.nameInput = document.getElementById('nameInput');
        this.greetBtn = document.getElementById('greetBtn');
        this.greetingMessage = document.getElementById('greetingMessage');
        this.confettiCanvas = document.getElementById('confettiCanvas');
        this.partyPopperContainer = document.getElementById('partyPopperContainer');
        this.glowBurstContainer = document.getElementById('glowBurstContainer');
        
        this.currentAnimation = null;
        this.animationTimeout = null;
        
        this.init();
    }
    
    init() {
        this.greetBtn.addEventListener('click', () => this.handleGreet());
        this.nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleGreet();
            }
        });
    }
    
    handleGreet() {
        const name = this.nameInput.value.trim();
        
        if (!name) {
            this.shakeInput();
            return;
        }
        
        this.displayGreeting(name);
        this.triggerRandomAnimation();
    }
    
    displayGreeting(name) {
        this.greetingMessage.textContent = `Hello ${name}`;
        this.greetingMessage.classList.add('show');
    }
    
    shakeInput() {
        this.nameInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            this.nameInput.style.animation = '';
        }, 500);
    }
    
    clearAnimations() {
        if (this.animationTimeout) {
            clearTimeout(this.animationTimeout);
        }
        
        this.confettiCanvas.getContext('2d').clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
        this.partyPopperContainer.innerHTML = '';
        this.glowBurstContainer.innerHTML = '';
        
        if (this.currentAnimation) {
            cancelAnimationFrame(this.currentAnimation);
            this.currentAnimation = null;
        }
    }
    
    triggerRandomAnimation() {
        this.clearAnimations();
        
        const animations = [
            () => this.confettiAnimation(),
            () => this.partyPopperAnimation(),
            () => this.glowBurstAnimation()
        ];
        
        const randomIndex = Math.floor(Math.random() * animations.length);
        animations[randomIndex]();
    }
    
    confettiAnimation() {
        const canvas = this.confettiCanvas;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const confettiPieces = [];
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c', '#22a6b3'];
        
        for (let i = 0; i < 150; i++) {
            confettiPieces.push({
                x: Math.random() * canvas.width,
                y: -20,
                vx: (Math.random() - 0.5) * 2,
                vy: Math.random() * 3 + 2,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                angle: Math.random() * 360,
                angleVelocity: (Math.random() - 0.5) * 10
            });
        }
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            confettiPieces.forEach((piece, index) => {
                piece.x += piece.vx;
                piece.y += piece.vy;
                piece.angle += piece.angleVelocity;
                piece.vy += 0.1;
                
                ctx.save();
                ctx.translate(piece.x, piece.y);
                ctx.rotate(piece.angle * Math.PI / 180);
                ctx.fillStyle = piece.color;
                ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
                ctx.restore();
                
                if (piece.y > canvas.height + 20) {
                    confettiPieces.splice(index, 1);
                }
            });
            
            if (confettiPieces.length > 0) {
                this.currentAnimation = requestAnimationFrame(animate);
            }
        };
        
        animate();
        
        this.animationTimeout = setTimeout(() => {
            this.clearAnimations();
        }, 5000);
    }
    
    partyPopperAnimation() {
        const container = this.partyPopperContainer;
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c'];
        
        const createBurst = (x, y) => {
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'party-particle';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                const angle = (Math.PI * 2 * i) / 30;
                const velocity = Math.random() * 200 + 100;
                particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
                particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
                
                container.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, 2000);
            }
        };
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createBurst(x, y);
            }, i * 200);
        }
        
        this.animationTimeout = setTimeout(() => {
            this.clearAnimations();
        }, 3000);
    }
    
    glowBurstAnimation() {
        const container = this.glowBurstContainer;
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
        
        const createGlow = (x, y) => {
            const glow = document.createElement('div');
            glow.className = 'glow-burst';
            glow.style.left = (x - 150) + 'px';
            glow.style.top = (y - 150) + 'px';
            glow.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            container.appendChild(glow);
            
            setTimeout(() => {
                glow.remove();
            }, 1500);
        };
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createGlow(x, y);
            }, i * 150);
        }
        
        this.animationTimeout = setTimeout(() => {
            this.clearAnimations();
        }, 2500);
    }
}

// Add shake animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GreetingApp();
});

// Handle window resize for canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
