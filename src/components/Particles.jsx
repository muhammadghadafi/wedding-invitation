import { useEffect, useRef } from "react";

// Jumlah, ukuran, kecepatan (minus = naik), dan warna tiap jenis
const jenis = {
    emas: { jumlah: 46, ukuran: [0.8, 2.6], kecepatan: [-0.15, -0.6], warna: ["#ffdf95"], cahaya: "#ffc65a" },
    bintang: { jumlah: 60, ukuran: [0.5, 1.8], kecepatan: [-0.01, -0.05], warna: ["#ffffff", "#d9e2ff", "#ffeec9"], cahaya: "#ffffff" },
    kelopak: { jumlah: 14, ukuran: [6, 14], kecepatan: [0.5, 1.3], warna: ["#eebfb2", "#f6dccb", "#d9aeb8"] },
    kelopakEmas: { jumlah: 14, ukuran: [6, 12], kecepatan: [0.5, 1.2], warna: ["#d4af37", "#f3d77c", "#c0392b"] },
    daun: { jumlah: 14, ukuran: [6, 14], kecepatan: [0.5, 1.3], warna: ["#c5d4b2", "#f3f1e3", "#9fb68a"] },
    hati: { jumlah: 8, ukuran: [5, 10], kecepatan: [-0.3, -0.8], warna: ["#f58fa8", "#ffb9a0", "#c9a4e6"] }
};

function getRandom([min, max]) {
    return min + Math.random() * (max - min);
}

// Membuat satu butir dengan posisi dan kecepatan acak
function createParticle(setelan, width, height) {
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: getRandom(setelan.ukuran),
        speed: getRandom(setelan.kecepatan),
        phase: Math.random() * Math.PI * 2,
        color: setelan.warna[Math.floor(Math.random() * setelan.warna.length)]
    };
}

// Butiran yang melayang di atas undangan: emas, bintang, kelopak, atau hati.
// full = selebar layar, className = letak kanvas (bawaan: di atas seluruh halaman)
export default function Particles({ type, full = false, className = "fixed inset-x-0 top-0 z-40 h-svh" }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const setelan = jenis[type];
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        let width = 0;
        let height = 0;
        let particles = [];
        let frame = 0;

        // Menyesuaikan ukuran kanvas dengan layar
        function handleResize() {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);

            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);

            if (!particles.length) {
                // Layar lebar butuh butiran lebih banyak supaya tidak terlihat sepi
                const jumlah = Math.round(setelan.jumlah * Math.min(3, Math.max(1, width / 480)));

                particles = Array.from({ length: jumlah }, () => createParticle(setelan, width, height));
            }
        }

        function draw(time) {
            const t = time / 1000;

            context.clearRect(0, 0, width, height);

            particles.forEach((item) => {
                item.y += item.speed;
                item.x += Math.sin(t + item.phase) * (setelan.cahaya ? 0.15 : 0.6);

                if (item.y > height + 20) {
                    item.y = -20;
                    item.x = Math.random() * width;
                }

                if (item.y < -20) {
                    item.y = height + 20;
                    item.x = Math.random() * width;
                }

                context.save();
                context.translate(item.x, item.y);

                if (setelan.cahaya) {
                    context.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + item.phase));
                    context.fillStyle = item.color;
                    context.shadowColor = setelan.cahaya;
                    context.shadowBlur = 9;
                    context.beginPath();
                    context.arc(0, 0, item.size, 0, Math.PI * 2);
                    context.fill();
                } else if (type === "hati") {
                    const s = item.size;

                    context.rotate(Math.sin(t + item.phase) * 0.4);
                    context.globalAlpha = 0.75;
                    context.fillStyle = item.color;
                    context.beginPath();
                    context.moveTo(0, s);
                    context.bezierCurveTo(-s * 1.8, -s * 0.2, -s * 0.8, -s * 1.3, 0, -s * 0.4);
                    context.bezierCurveTo(s * 0.8, -s * 1.3, s * 1.8, -s * 0.2, 0, s);
                    context.fill();
                } else {
                    context.rotate(t * 0.6 + item.phase);
                    context.scale(1, 0.45 + 0.55 * Math.abs(Math.sin(t * 1.1 + item.phase)));
                    context.globalAlpha = 0.85;
                    context.fillStyle = item.color;
                    context.beginPath();
                    context.moveTo(0, item.size);
                    context.bezierCurveTo(-item.size, item.size * 0.3, -item.size * 0.8, -item.size, 0, -item.size * 0.7);
                    context.bezierCurveTo(item.size * 0.8, -item.size, item.size, item.size * 0.3, 0, item.size);
                    context.fill();
                }

                context.restore();
            });

            frame = requestAnimationFrame(draw);
        }

        handleResize();
        frame = requestAnimationFrame(draw);
        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", handleResize);
        };
    }, [type]);

    return (
        <>
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className={`pointer-events-none mx-auto w-full ${className} ${full ? "" : "max-w-[480px]"}`}
            />
        </>
    );
}
