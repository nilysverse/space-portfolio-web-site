import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let shootingStars = [];
    
    // Mouse tracking for interactive parallax
    let mouse = { x: null, y: null, radius: 150 };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Interaction with mouse (Parallax push)
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          
          const maxDistance = mouse.radius;
          let force = (maxDistance - distance) / maxDistance;
          if (force < 0) force = 0;

          let directionX = (forceDirectionX * force * this.density) * 0.1;
          let directionY = (forceDirectionY * force * this.density) * 0.1;

          if (distance < mouse.radius) {
            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }

      draw() {
        ctx.fillStyle = 'rgba(96, 165, 250, 0.5)'; // Blue tint for Aerospace feel
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
    }

    class ShootingStar {
      constructor() {
        this.reset();
      }
      
      reset() {
        this.x = Math.random() * canvas.width * 2; // Spawn anywhere from left to far right
        this.y = -50; // Start above screen
        this.len = Math.random() * 150 + 80; // Much longer tails
        this.speed = Math.random() * 15 + 20; // Even faster
        this.size = Math.random() * 2.5 + 1.5; // Thicker heads
        this.waitTime = Math.random() * 150 + 20; // Shorter wait times = more frequent
        this.active = false;
      }

      update() {
        if (!this.active) {
          this.waitTime--;
          if (this.waitTime <= 0) this.active = true;
          return;
        }

        // Move diagonally down-left
        this.x -= this.speed;
        this.y += this.speed;

        if (this.x < -this.len || this.y > canvas.height + this.len) {
          this.reset();
        }
      }

      draw() {
        if (!this.active) return;
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x + this.len, this.y - this.len);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)'); // Blinding white head
        gradient.addColorStop(0.1, 'rgba(14, 165, 233, 0.9)'); // Cyan core
        gradient.addColorStop(1, 'rgba(14, 165, 233, 0)'); // Faded tail
        
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.9)'; // Neon glow effect
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.size;
        ctx.lineCap = "round";
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.len, this.y - this.len);
        ctx.stroke();
        ctx.closePath();
        
        ctx.shadowBlur = 0; // Reset for other particles
      }
    }

    const initParticles = () => {
      particles = [];
      const numParticles = (canvas.width * canvas.height) / 12000; // Responsive amount
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }

      shootingStars = [];
      for (let i = 0; i < 7; i++) { // Increased max meteors from 4 to 7
        shootingStars.push(new ShootingStar());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Draw connecting lines
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 - distance / 800})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < shootingStars.length; i++) {
        shootingStars[i].update();
        shootingStars[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="mesh-background">
      <canvas ref={canvasRef} className="particles-canvas" />

      {/* Animated Glowing Orbs for pure Glassmorphism aesthetic */}
      <motion.div 
        className="glow-orb orb-1"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="glow-orb orb-2"
        animate={{
          x: [0, -150, 100, 0],
          y: [0, 150, -100, 0],
          scale: [1, 1.5, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="glow-orb orb-3"
        animate={{
          x: [0, 200, -150, 0],
          y: [0, 50, 150, 0],
          scale: [1, 0.8, 1.3, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <style>{`
        .mesh-background {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: #05050A; /* Extremely dark, sleek base */
          z-index: -10;
          overflow: hidden;
        }

        .particles-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1; /* Above the dark background but below content */
          pointer-events: none; /* Let clicks pass through */
        }

        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.6;
          z-index: 0;
        }

        .orb-1 {
          top: -10%;
          left: -10%;
          width: 50vw;
          height: 50vw;
          background: #E2E8F0; /* Silver / Pale Gray */
          opacity: 0.3;
        }

        .orb-2 {
          bottom: -20%;
          right: -10%;
          width: 60vw;
          height: 60vw;
          background: #3b82f6; /* Deep Glass Blue */
          opacity: 0.2;
        }

        .orb-3 {
          top: 30%;
          left: 40%;
          width: 40vw;
          height: 40vw;
          background: #8b5cf6; /* Cyber Purple */
          opacity: 0.15;
        }
      `}</style>
    </div>
  );
};

export default Background;
