import { motion, useScroll, useTransform } from "motion/react";

const halus = [0.22, 1, 0.36, 1];

// Lapisan yang bergerak lebih lambat dari scroll. depth makin besar = makin jauh
export function Parallax({ depth = 100, className = "", children }) {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 900], [0, depth]);

    return (
        <>
            <motion.div style={{ y }} className={className}>{children}</motion.div>
        </>
    );
}

// Lapisan adegan yang masuk dari posisi "from"
export function Layer({ from, delay = 0, duration = 1.7, className = "", style, children }) {
    return (
        <>
            <motion.div
                className={className}
                style={style}
                initial={from}
                animate={{ x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, opacity: 1 }}
                transition={{ duration, delay, ease: halus }}
            >
                {children}
            </motion.div>
        </>
    );
}

// Kartu nama tamu dan tombol buka di cover
export function GuestCard({ guestName, handleOpen, className = "", nameClass = "", buttonClass = "", sapaan = "Kepada Bapak/Ibu/Saudara/i", children }) {
    return (
        <>
            <div className={className}>
                {children}
                <p>{sapaan}</p>
                <p className={`mt-1 break-words ${nameClass}`}>{guestName}</p>
                <button type="button" onClick={handleOpen} className={`napas mt-5 cursor-pointer ${buttonClass}`}>Buka undangan</button>
            </div>
        </>
    );
}
