"use client";

import { useEffect } from "react";

const PETALS = ["✿", "❀", "·", "*", "✦"];
const COLORS = ["#ef9fb3", "#d9708c", "#8fa874", "#f6c4d0"];

/** Clicking empty space drops a few little ASCII petals. */
export default function PetalBurst() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a,button,input,textarea,[role=dialog],canvas")) return;
      for (let i = 0; i < 7; i++) {
        const el = document.createElement("span");
        el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
        el.setAttribute("aria-hidden", "true");
        const size = 10 + Math.random() * 10;
        Object.assign(el.style, {
          position: "fixed",
          left: `${e.clientX}px`,
          top: `${e.clientY}px`,
          fontSize: `${size}px`,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          pointerEvents: "none",
          zIndex: "100",
          fontFamily: "ui-monospace, monospace",
        });
        document.body.appendChild(el);
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 50;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 20;
        el.animate(
          [
            { transform: "translate(-50%,-50%) scale(0.4) rotate(0deg)", opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${Math.random() * 180}deg)`, opacity: 1, offset: 0.35 },
            { transform: `translate(calc(-50% + ${dx * 1.3}px), calc(-50% + ${dy + 90}px)) scale(0.8) rotate(${Math.random() * 360}deg)`, opacity: 0 },
          ],
          { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.22,1,.36,1)" },
        ).onfinish = () => el.remove();
      }
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);
  return null;
}
