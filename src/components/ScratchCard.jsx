import { useEffect, useRef, useState } from "react";

// Kartu gosok: isinya terlihat setelah lapisan atasnya digosok
export default function ScratchCard({ children, color = "#ff5d8f", textColor = "#ffffff", className = "", buttonClass = "" }) {
    const canvasRef = useRef(null);
    const drawingRef = useRef(false);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) {
            return;
        }

        const context = canvas.getContext("2d");

        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        context.fillStyle = color;
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = textColor;
        context.globalAlpha = 0.2;

        for (let x = 0; x < canvas.width; x += 22) {
            for (let y = 0; y < canvas.height; y += 22) {
                context.beginPath();
                context.arc(x + ((y / 22) % 2) * 11, y, 4, 0, Math.PI * 2);
                context.fill();
            }
        }

        context.globalAlpha = 1;
        context.font = "bold 20px sans-serif";
        context.textAlign = "center";
        context.fillText("Gosok di sini", canvas.width / 2, canvas.height / 2 + 7);
    }, [color, textColor]);

    // Menghapus lapisan di posisi jari
    function handleScratch(e) {
        if (!drawingRef.current) {
            return;
        }

        const canvas = canvasRef.current;
        const box = canvas.getBoundingClientRect();
        const context = canvas.getContext("2d");

        context.globalCompositeOperation = "destination-out";
        context.beginPath();
        context.arc(((e.clientX - box.left) * canvas.width) / box.width, ((e.clientY - box.top) * canvas.height) / box.height, 24, 0, Math.PI * 2);
        context.fill();
    }

    // Kalau sudah cukup banyak yang digosok, buka semuanya
    function handleEnd() {
        if (!drawingRef.current) {
            return;
        }

        drawingRef.current = false;

        const canvas = canvasRef.current;
        const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
        let cleared = 0;

        for (let i = 3; i < data.length; i += 64) {
            cleared += data[i] === 0 ? 1 : 0;
        }

        if (cleared / (data.length / 64) > 0.35) {
            setRevealed(true);
        }
    }

    return (
        <>
            <div className={`relative overflow-hidden ${className}`}>
                <div aria-hidden={!revealed}>{children}</div>
                <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className={`absolute inset-0 size-full cursor-grab touch-none transition-opacity duration-700 ${revealed ? "pointer-events-none opacity-0" : ""}`}
                    onPointerDown={(e) => {
                        drawingRef.current = true;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        handleScratch(e);
                    }}
                    onPointerMove={handleScratch}
                    onPointerUp={handleEnd}
                    onPointerCancel={handleEnd}
                />
            </div>
            {!revealed && (
                <button type="button" onClick={() => setRevealed(true)} className={`mt-3 cursor-pointer py-2 underline underline-offset-4 ${buttonClass}`}>
                    Langsung buka
                </button>
            )}
        </>
    );
}
