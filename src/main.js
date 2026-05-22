import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. Background Canvas Star Field Particle Engine
     ========================================================================== */
  const canvas = document.getElementById('stars-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 65;
    
    // Set proper canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle Blueprints
    class SpaceStar {
      constructor() {
        this.reset();
      }
      
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.18;
        this.speedY = (Math.random() - 0.5) * 0.18;
        this.opacity = Math.random() * 0.75 + 0.15;
        this.colorType = Math.random() > 0.85 ? 'green' : (Math.random() > 0.85 ? 'cyan' : 'white');
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Bounce or wrap edges
        if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
        if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
        
        // Slight opacity twinkling
        this.opacity += (Math.random() - 0.5) * 0.02;
        if (this.opacity < 0.1) this.opacity = 0.1;
        if (this.opacity > 0.9) this.opacity = 0.9;
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        if (this.colorType === 'green') {
          ctx.fillStyle = `rgba(46, 251, 69, ${this.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#2efb45';
        } else if (this.colorType === 'cyan') {
          ctx.fillStyle = `rgba(0, 229, 255, ${this.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#00e5ff';
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for next draws
      }
    }
    
    // Initialize stars array
    for (let i = 0; i < particleCount; i++) {
      particles.push(new SpaceStar());
    }
    
    // Connect particles with thin subtle lines if close
    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };
    
    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background glow nodes manually to emulate nebulae
      const gradient = ctx.createRadialGradient(
        canvas.width * 0.7, canvas.height * 0.4, 50,
        canvas.width * 0.7, canvas.height * 0.4, 500
      );
      gradient.addColorStop(0, 'rgba(5, 41, 30, 0.2)');
      gradient.addColorStop(0.5, 'rgba(3, 15, 34, 0.1)');
      gradient.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(star => {
        star.update();
        star.draw();
      });
      
      drawConnections();
      requestAnimationFrame(animate);
    };
    
    animate();
  }

});
