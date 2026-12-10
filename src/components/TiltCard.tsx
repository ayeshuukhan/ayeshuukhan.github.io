import { useRef, type PointerEvent, type ReactNode } from "react";

// With a mouse, tilts its card toward the pointer and lights the spot under it.
// On a touch screen, presses the card in and lights the spot that was touched.
const TiltCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();

  // Where the pointer is on the card, from 0 to 1 on each side. Also moves the light there.
  const point = (el: HTMLDivElement, e: PointerEvent<HTMLDivElement>) => {
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    return { x, y };
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const { x, y } = point(el, e);
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
  };

  const press = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "mouse") return;
    window.clearTimeout(timer.current);
    point(el, e);
    el.dataset.pressed = "";
  };

  // Waits a moment, so that a quick tap can still be seen.
  const release = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => delete ref.current?.dataset.pressed, 150);
  };

  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerDown={press}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={leave}
      className={`tilt-card ${className}`}
    >
      {children}
    </div>
  );
};

export default TiltCard;
