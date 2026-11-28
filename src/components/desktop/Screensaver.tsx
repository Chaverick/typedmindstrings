"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface ScreensaverProps {
  onDismiss: () => void;
}

export function Screensaver({ onDismiss }: ScreensaverProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 130 }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 1200 + 80,
    }));

    // Bouncing retro logo box
    let bx = 120;
    let by = 100;
    let vx = 2.1;
    let vy = 1.7;
    const colors = ["#c5ff4a", "#1fc7ff", "#f5c84b", "#e6835c"];
    let colorIdx = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "rgba(18, 15, 12, 0.35)";
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      for (const s of stars) {
        s.z -= 6;
        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * 1600;
          s.y = (Math.random() - 0.5) * 1000;
          s.z = 1200;
        }
        const sx = (s.x / s.z) * 420 + cx;
        const sy = (s.y / s.z) * 420 + cy;
        const size = Math.max(1, (1 - s.z / 1200) * 3.5);
        ctx.fillStyle = s.z < 380 ? "#c5ff4a" : "#e2dacd";
        ctx.fillRect(sx, sy, size, size);
      }

      // Bouncing TYPEDMINDSTRINGS 98 badge
      const boxW = 240;
      const boxH = 56;
      bx += vx;
      by += vy;
      if (bx <= 16 || bx + boxW >= w - 16) {
        vx *= -1;
        colorIdx = (colorIdx + 1) % colors.length;
      }
      if (by <= 16 || by + boxH >= h - 16) {
        vy *= -1;
        colorIdx = (colorIdx + 1) % colors.length;
      }

      ctx.strokeStyle = colors[colorIdx];
      ctx.lineWidth = 2;
      ctx.fillStyle = "rgba(16, 20, 32, 0.85)";
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.strokeRect(bx, by, boxW, boxH);

      ctx.fillStyle = colors[colorIdx];
      ctx.font = "bold 14px monospace";
      ctx.fillText("TYPEDMINDSTRINGS 98", bx + 26, by + 26);
      ctx.fillStyle = "#d8cfbe";
      ctx.font = "11px monospace";
      ctx.fillText("SHIP, SHIP, SHIP · MOVE TO WAKE", bx + 16, by + 44);

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const dismiss = () => onDismiss();
    const timer = setTimeout(() => {
      window.addEventListener("mousemove", dismiss, { once: true });
      window.addEventListener("keydown", dismiss, { once: true });
      window.addEventListener("pointerdown", dismiss, { once: true });
    }, 350);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", dismiss);
    };
  }, [onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9990] bg-[#120f0c]"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </motion.div>
  );
}
