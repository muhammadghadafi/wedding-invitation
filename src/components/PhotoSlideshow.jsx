import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// Foto berganti otomatis (menyapu dari kanan) sambil membesar pelan
export default function PhotoSlideshow({ photos, className = "" }) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setActive((previous) => (previous + 1) % photos.length), 4800);

        return () => clearInterval(interval);
    }, [photos.length]);

    return (
        <>
            {/* isolate: urutan lapisan foto tidak bocor keluar, jadi bunga di sekitar foto tidak muncul-hilang saat berganti */}
            <div className="relative isolate size-full overflow-hidden">
                <AnimatePresence initial={false}>
                    {/* Foto baru menyapu masuk dari kanan menutupi foto lama, tanpa tembus pandang */}
                    <motion.div
                        key={active}
                        className="absolute inset-0"
                        initial={{ clipPath: "inset(0 0 0 100%)", zIndex: 1 }}
                        animate={{ clipPath: "inset(0 0 0 0%)", zIndex: 1 }}
                        exit={{ clipPath: "inset(0 0 0 0.01%)", zIndex: 0, transition: { duration: 1.2 } }}
                        transition={{ duration: 1.1, ease: [0.6, 0, 0.2, 1] }}
                    >
                        <img
                            src={photos[active].foto}
                            alt={photos[active].alt}
                            className={`ken-burns size-full object-cover ${className}`}
                            style={{ objectPosition: photos[active].posisi }}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>
        </>
    );
}
