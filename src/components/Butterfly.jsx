import { motion } from "motion/react";

const sayap = "M50 48C44 22 24 2 8 6C-2 10 4 34 16 44C24 50 40 52 50 50C36 54 20 60 20 74C22 90 42 84 50 56Z";

// Kupu-kupu yang terbang mengikuti jalur (path dalam persen layar)
export default function Butterfly({ color, edge, size = 56, x, y, duration = 14, delay = 0 }) {
    return (
        <>
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 size-full"
                initial={{ x: x[0], y: y[0], opacity: 0 }}
                animate={{ x, y, opacity: 1 }}
                transition={{
                    x: { duration, delay, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
                    y: { duration: duration * 0.8, delay, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
                    opacity: { duration: 1, delay }
                }}
            >
                <div className="relative rotate-[18deg]" style={{ width: size, height: size, perspective: 200 }}>
                    {[false, true].map((mirrored) => (
                        <div key={String(mirrored)} className="absolute inset-0" style={{ transform: mirrored ? "scaleX(-1)" : undefined }}>
                            <svg viewBox="0 0 100 100" className="kepak size-full" style={{ transformOrigin: "50% 50%" }}>
                                <path d={sayap} fill={color} stroke={edge} strokeWidth="4" />
                                <path d="M46 47C38 34 28 22 18 18M46 47C36 42 26 36 16 32M46 54C38 60 32 66 30 74" fill="none" stroke={edge} strokeWidth="2" />
                            </svg>
                        </div>
                    ))}
                    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
                        <path d="M50 36v34M50 36l-8-14M50 36l8-14" stroke={edge} strokeWidth="4" strokeLinecap="round" fill="none" />
                    </svg>
                </div>
            </motion.div>
        </>
    );
}
