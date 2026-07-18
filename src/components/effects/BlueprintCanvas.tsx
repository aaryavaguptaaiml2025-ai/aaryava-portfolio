import { useEffect, useRef } from "react";

/**
 * The signature visual moment for the hero. A quiet, technical blueprint grid —
 * evoking schematics and engineering drawings rather than gaming/neon aesthetics.
 * A soft spotlight follows the cursor at low opacity; corner coordinates tick like
 * a live technical readout. Built on canvas to stay lightweight (no 3D libraries).
 */
export function BlueprintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function onMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.current.tx = (e.clientX - rect.left) / rect.width;
      mouse.current.ty = (e.clientY - rect.top) / rect.height;
    }
    window.addEventListener("mousemove", onMove);

    const gridSize = 42;
    let t = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // ease cursor toward target
      mouse.current.x += (mouse.current.tx - mouse.current.x) * 0.04;
      mouse.current.y += (mouse.current.ty - mouse.current.y) * 0.04;

      const spotX = mouse.current.x * width;
      const spotY = mouse.current.y * height;

      // base grid
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // spotlight-illuminated grid (brighter lines near cursor)
      const radius = 260;
      const grad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, radius);
      grad.addColorStop(0, "rgba(59,130,246,0.16)");
      grad.addColorStop(1, "rgba(59,130,246,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(spotX, spotY, radius, 0, Math.PI * 2);
      ctx.fill();

      // intersections near spotlight get small dots (like blueprint nodes)
      ctx.fillStyle = "rgba(96,165,250,0.5)";
      for (let x = 0; x <= width; x += gridSize) {
        for (let y = 0; y <= height; y += gridSize) {
          const d = Math.hypot(x - spotX, y - spotY);
          if (d < radius * 0.6) {
            const alpha = 1 - d / (radius * 0.6);
            ctx.globalAlpha = alpha * 0.7;
            ctx.beginPath();
            ctx.arc(x, y, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;

      t += prefersReduced ? 0 : 1;
      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
