import { useEffect, useRef } from "react";

// Animated particle canvas + gradient blobs for premium hero/background feel.
export default function AnimatedBackground({ dense = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const count = dense ? 70 : 45;
    const colors = ["#7c3aed", "#06b6d4", "#a78bfa", "#22d3ee"];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.6,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const connectDistance = 130;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // particles
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < connectDistance) {
            ctx.beginPath();
            ctx.strokeStyle = "#7c3aed";
            ctx.globalAlpha = (1 - dist / connectDistance) * 0.18;
            ctx.lineWidth = 0.6;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    };
    draw();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [dense]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient blobs */}
      <div className="blob w-[40rem] h-[40rem] bg-primary-600/25 -top-40 -left-40 animate-float-slow" />
      <div className="blob w-[32rem] h-[32rem] bg-accent-500/20 top-1/3 -right-40 animate-float" />
      <div className="blob w-[28rem] h-[28rem] bg-fuchsia-600/15 bottom-0 left-1/4 animate-pulse-glow" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-60 mask-fade-b" />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
