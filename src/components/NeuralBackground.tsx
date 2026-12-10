import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Signal = { from: Node; to: Node; t: number };

const REACH = 140; // nodes closer than this are connected, in px

// A slowly drifting neural network, with signals travelling along its connections.
const NeuralBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nodes: Node[] = [];
    let signals: Signal[] = [];
    let W = 0;
    let H = 0;

    // Speed in px per second, in either direction.
    const speed = () => (Math.random() - 0.5) * 30;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      // A phone's address bar changes the height while scrolling. Keep the network then.
      const keep = box.width === W && Math.abs(box.height - H) < 150;
      const ratio = window.devicePixelRatio || 1;
      W = box.width;
      H = box.height;
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (keep) return;
      const count = Math.min(Math.round((W * H) / (W < 700 ? 5500 : 8000)), 140);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: speed(),
        vy: speed(),
        r: 1.8 + Math.random() * 2,
      }));
      signals = [];
    };

    const draw = (dt: number) => {
      const rgb =
        getComputedStyle(document.documentElement).getPropertyValue("--net-rgb").trim() || "147, 90, 250";
      ctx.clearRect(0, 0, W, H);

      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        // Bounce off the edges.
        if (n.x < 0 || n.x > W) n.vx = n.x < 0 ? Math.abs(n.vx) : -Math.abs(n.vx);
        if (n.y < 0 || n.y > H) n.vy = n.y < 0 ? Math.abs(n.vy) : -Math.abs(n.vy);
      }

      const links: [Node, Node][] = [];
      ctx.lineWidth = 1.4;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > REACH) continue;
          links.push([a, b]);
          // Stays strong for most of its reach, then fades out.
          ctx.strokeStyle = `rgba(${rgb}, ${Math.min((1 - d / REACH) * 1.8, 0.9)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgb(${rgb})`;
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (still) return;

      // Send new signals now and then, up to a handful at once.
      if (links.length && signals.length < 14 && Math.random() < dt * 8) {
        const [from, to] = links[Math.floor(Math.random() * links.length)];
        signals.push({ from, to, t: 0 });
      }
      signals = signals.filter((s) => (s.t += dt * 1.1) < 1);
      for (const { from, to, t } of signals) {
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t;
        ctx.fillStyle = `rgba(${rgb}, 0.35)`;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgb(${rgb})`;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      // Cap the step, so that nothing jumps after the tab has been in the background.
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;
      draw(still ? 0 : dt);
      raf = requestAnimationFrame(loop);
    };

    resize();
    draw(0);
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Hidden behind the content in the middle (.hero-clear) and faded out at the bottom.
  return (
    <div className="hero-clear absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ WebkitMaskImage: "linear-gradient(#000 70%, transparent)", maskImage: "linear-gradient(#000 70%, transparent)" }}
      />
    </div>
  );
};

export default NeuralBackground;
