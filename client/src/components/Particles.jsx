import { useEffect, useRef } from "react";

// Subtle cool starlight/slate particle network matching the obsidian AuthKit atmosphere.
const COLORS = ["#8AB4F8", "#C4D6F5", "#FFFFFF"];

export default function Particles() {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas.getContext("2d");
        let raf;
        let w, h;
        const count = window.innerWidth < 700 ? 30 : 60;
        const dots = Array.from({ length: count }, () => ({
            x: Math.random(),
            y: Math.random(),
            vx: (Math.random() - 0.5) * 0.00012,
            vy: (Math.random() - 0.5) * 0.00012,
            r: Math.random() * 1.4 + 0.5,
            c: COLORS[Math.floor(Math.random() * COLORS.length)]
        }));

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            for (const d of dots) {
                d.x = (d.x + d.vx + 1) % 1;
                d.y = (d.y + d.vy + 1) % 1;
            }
            for (let i = 0; i < dots.length; i++) {
                for (let j = i + 1; j < dots.length; j++) {
                    const dx = (dots[i].x - dots[j].x) * w;
                    const dy = (dots[i].y - dots[j].y) * h;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 130) {
                        ctx.strokeStyle = `rgba(148, 179, 226, ${0.075 * (1 - dist / 130)})`;
                        ctx.beginPath();
                        ctx.moveTo(dots[i].x * w, dots[i].y * h);
                        ctx.lineTo(dots[j].x * w, dots[j].y * h);
                        ctx.stroke();
                    }
                }
            }
            for (const d of dots) {
                ctx.fillStyle = d.c;
                ctx.globalAlpha = 0.35;
                ctx.beginPath();
                ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            raf = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
