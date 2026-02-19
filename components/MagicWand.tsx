import React, { useEffect, useRef } from 'react';

const MagicWand: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    const colors = {
      purple: '#a855f7',
      red: '#ef4444',
      white: '#ffffff',
      gold: '#fbbf24'
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      life: number;
      decay: number;
      isStar: boolean;
      angle: number;
      spin: number;

      constructor(x: number, y: number, color: string, isClick: boolean = false) {
        this.x = x;
        this.y = y;
        this.isStar = Math.random() > 0.9;
        this.size = Math.random() * (isClick ? 6 : 3) + (this.isStar ? 2 : 1);
        this.speedX = (Math.random() - 0.5) * (isClick ? 10 : 2);
        this.speedY = (Math.random() - 0.5) * (isClick ? 10 : 2);
        this.color = color;
        this.life = 1;
        this.decay = isClick ? 0.015 : 0.03;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.y += 0.02; // Soft magic gravity
        this.life -= this.decay;
        this.angle += this.spin;
        if (this.size > 0.1) this.size -= 0.01;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = this.color;
        ctx.shadowBlur = this.isStar ? 12 : 6;
        ctx.shadowColor = this.color;
        
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        if (this.isStar) {
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            ctx.lineTo(this.size * 2, 0);
            ctx.lineTo(0, this.size / 4);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      particles.push(new Particle(e.clientX, e.clientY, colors.purple));
      particles.push(new Particle(e.clientX, e.clientY, colors.red));
      if (Math.random() > 0.96) {
        particles.push(new Particle(e.clientX, e.clientY, colors.gold));
      }
    };

    const playMagicSound = () => {
      try {
        if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const audioCtx = audioContextRef.current;
        if (audioCtx.state === 'suspended') audioCtx.resume();
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200 + Math.random() * 400, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.2);
        
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      } catch (e) {
        console.warn("Audio playback failed", e);
      }
    };

    const handleClick = (e: MouseEvent) => {
      playMagicSound();
      for (let i = 0; i < 20; i++) {
        const color = i % 3 === 0 ? colors.purple : (i % 3 === 1 ? colors.red : colors.gold);
        particles.push(new Particle(e.clientX, e.clientY, color, true));
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);
    
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
      cancelAnimationFrame(animationFrameId);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default MagicWand;