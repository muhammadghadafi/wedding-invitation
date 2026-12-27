import { motion } from "motion/react";

const awal = {
    bawah: { opacity: 0, y: 60 },
    kiri: { opacity: 0, x: -90 },
    kanan: { opacity: 0, x: 90 },
    zoom: { opacity: 0, scale: 0.7 }
};

// Memunculkan isi saat di-scroll. from: "bawah", "kiri", "kanan", atau "zoom"
export default function Reveal({ children, className = "", from = "bawah", delay = 0 }) {
    return (
        <>
            <motion.div
                className={className}
                initial={awal[from]}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>
        </>
    );
}
