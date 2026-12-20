import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/hooks";

interface Node { x: number; y: number; vx: number; vy: number; r: number; c: number }
interface Packet { a: Node; b: Node; t: number; c: string }

/**
 * Animated distributed-system backdrop: drifting nodes, links between
 * neighbours, and glowing "packets" that travel along the links.
 * Nodes are nudged away from the cursor.
 */
export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const host = cv.parentElement!;
    let W = 0, H = 0, raf = 0;
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    const mouse = { x: -9999, y: -9999 };
    let colors = { a: ["#5eead4", "#f472b6", "#a78bfa"], line: "#9aa0ad" };
    const LINK = 140;

    const recolor = () => {
      const cs = getComputedStyle(document.documentElement);
      colors = {
        a: ["--a1", "--a2", "--a3"].map((v) => cs.getPropertyValue(v).trim()),
        line: cs.getPropertyValue("--muted").trim(),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.offsetWidth;
      H = cv.offsetHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (W * H) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 1,
        c: Math.floor(Math.random() * 3),
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 22000) {
          n.vx += (dx / d2) * 2.2;
          n.vy += (dy / d2) * 2.2;
        }
        n.vx = n.vx * 0.985 + (Math.random() - 0.5) * 0.02;
        n.vy = n.vy * 0.985 + (Math.random() - 0.5) * 0.02;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.line;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d >= LINK) continue;
          ctx.globalAlpha = (1 - d / LINK) * 0.22;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (Math.random() < 0.0009 && packets.length < 40) packets.push({ a, b, t: 0, c: colors.a[a.c] });
        }
      }
      ctx.globalAlpha = 0.7;
      for (const n of nodes) {
        ctx.fillStyle = colors.a[n.c];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      packets = packets.filter((p) => (p.t += 0.018) < 1);
      for (const p of packets) {
        ctx.fillStyle = p.c;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.a.x + (p.b.x - p.a.x) * p.t, p.a.y + (p.b.y - p.a.y) * p.t, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!prefersReducedMotion()) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onTheme = () => recolor();

    recolor();
    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("themechange", onTheme);
    host.addEventListener("mousemove", onMove);
    host.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("themechange", onTheme);
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="net-canvas" aria-hidden="true" />;
}
