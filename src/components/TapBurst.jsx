import { motion } from "motion/react";

// Hati kecil yang meledak di titik yang diketuk
export default function TapBurst({ bursts, colors }) {
    return (
        <>
            <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
                {bursts.map((burst) => (
                    <div key={burst.id} className="absolute" style={{ left: burst.x, top: burst.y }}>
                        {Array.from({ length: 9 }, (_, index) => {
                            const sudut = (index / 9) * Math.PI * 2;

                            return (
                                <motion.svg
                                    key={index}
                                    viewBox="0 0 24 24"
                                    className="absolute -top-2.5 -left-2.5 size-5"
                                    fill={colors[index % colors.length]}
                                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                                    animate={{ x: Math.cos(sudut) * 62, y: Math.sin(sudut) * 62 + 18, scale: [0.3, 1.1, 0], rotate: index * 40 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <path d="M12 21C3 15 2 10 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 2-1 7-10 13z" />
                                </motion.svg>
                            );
                        })}
                    </div>
                ))}
            </div>
        </>
    );
}
