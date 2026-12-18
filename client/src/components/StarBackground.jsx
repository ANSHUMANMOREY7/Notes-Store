import { memo, useEffect, useRef } from "react";

const StarsBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let particles = [];
    let pulses = [];
    let connections = [];
    let animationId = null;
    let lastTime = 0;

    // Create network particles.
    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 16,
      radius: 0.8 + Math.random() * 0.8,
      opacity: 0.4 + Math.random() * 0.5,
    });

    // Create a travelling energy pulse.
    const createPulse = () => {
      if (!connections.length) return null;

      const connection =
        connections[Math.floor(Math.random() * connections.length)];

      const reverse = Math.random() > 0.5;

      return {
        from: reverse ? connection.b : connection.a,
        to: reverse ? connection.a : connection.b,
        progress: 0,
        speed: 0.35 + Math.random() * 0.2,
      };
    };

    // Update energy pulse positions.
    const updatePulses = (delta) => {
      const maxPulses =  3;

      pulses = pulses.filter(
        (pulse) =>
          pulse.progress < 1 &&
          particles.includes(pulse.from) &&
          particles.includes(pulse.to)
      );

      pulses = pulses.slice(0, 3);

      while (pulses.length < maxPulses) {
        const pulse = createPulse();

        if (!pulse) break;

        pulses.push(pulse);
      }

      pulses.forEach((pulse) => {
        pulse.progress = Math.min(
          1,
          pulse.progress + pulse.speed * delta
        );
      });
    };

    // Draw travelling energy lights.
    const drawPulses = (connectionDistance) => {
      if (motionQuery.matches) return;

      pulses.forEach((pulse) => {
        const { from, to, progress } = pulse;

        const distance = Math.hypot(
          from.x - to.x,
          from.y - to.y
        );

        if (distance >= connectionDistance) return;

        const x = from.x + (to.x - from.x) * progress;
        const y = from.y + (to.y - from.y) * progress;

        // Smooth fade-in and fade-out.
        const opacity =
          Math.sin(progress * Math.PI) *
          Math.min(
            1,
            (1 - distance / connectionDistance) * 3
          );

        const tailProgress = Math.max(0, progress - 0.12);

        const tailX =
          from.x + (to.x - from.x) * tailProgress;

        const tailY =
          from.y + (to.y - from.y) * tailProgress;

        ctx.save();

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#c084fc";

        // Travelling light trail.
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(x, y);
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(216, 180, 254, ${opacity})`;
        ctx.stroke();

        // Bright white centre.
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        ctx.restore();
      });
    };

    // Draw the constellation network.
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const connectionDistance = mobileQuery.matches ? 115 : 150;

      connections = [];

      // Draw network connections.
      ctx.lineWidth = 0.7;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];

          const distance = Math.hypot(
            a.x - b.x,
            a.y - b.y
          );

          if (distance < connectionDistance) {
            // Store suitable connections for energy pulses.
            if (
              distance > 35 &&
              distance < connectionDistance * 0.85
            ) {
              connections.push({ a, b });
            }

            const opacity =
              (1 - distance / connectionDistance) * 0.4;

            ctx.strokeStyle =
              `rgba(192, 132, 252, ${opacity})`;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw energy pulses.
      drawPulses(connectionDistance);

      // Draw particles.
      particles.forEach((particle, index) => {
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          index % 3 === 0
            ? `rgba(192, 132, 252, ${particle.opacity})`
            : `rgba(255, 255, 255, ${particle.opacity})`;

        ctx.fill();
      });
    };

    // Handle viewport resizing.
    const resize = () => {
      const previousWidth = width;
      const previousHeight = height;

      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (
  width === previousWidth &&
  height === previousHeight
) {
  return;
}

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = mobileQuery.matches ? 50 : 65;

      // Preserve existing particle positions.
      if (previousWidth && previousHeight) {
        particles.forEach((particle) => {
          particle.x *= width / previousWidth;
          particle.y *= height / previousHeight;
        });
      }

      particles = particles.slice(0, count);

      while (particles.length < count) {
        particles.push(createParticle());
      }

      // Remove pulses whose particles no longer exist.
      pulses = pulses.filter(
        (pulse) =>
          particles.includes(pulse.from) &&
          particles.includes(pulse.to)
      );

      pulses = pulses.slice(0, mobileQuery.matches ? 2 : 3);

      draw();
    };

    // Main animation loop.
    const animate = (time) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 1000, 0.05)
        : 0;

      lastTime = time;

      particles.forEach((particle) => {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        // Bounce gently at screen boundaries.
        if (particle.x <= 0 || particle.x >= width) {
          particle.vx *= -1;
          particle.x = Math.max(
            0,
            Math.min(width, particle.x)
          );
        }

        if (particle.y <= 0 || particle.y >= height) {
          particle.vy *= -1;
          particle.y = Math.max(
            0,
            Math.min(height, particle.y)
          );
        }
      });

      updatePulses(delta);

      draw();

      animationId = requestAnimationFrame(animate);
    };

    // Stop animation.
    const stop = () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }

      lastTime = 0;
    };

    // Start or resume animation.
    const start = () => {
      stop();

      if (document.hidden || motionQuery.matches) {
        draw();
        return;
      }

      animationId = requestAnimationFrame(animate);
    };

    resize();
    start();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    motionQuery.addEventListener("change", start);

    // Cleanup.
    return () => {
      stop();

      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      motionQuery.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
className="fixed top-0 left-0 w-full h-[100lvh] md:h-full z-[5] pointer-events-none"
    />
  );
};

export default memo(StarsBackground);