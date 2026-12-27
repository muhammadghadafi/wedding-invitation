import { motion } from "motion/react";
import { useEffect, useState } from "react";

// Menghitung sisa waktu sampai acara dimulai. Tanggal tanpa jam dihitung dari pukul 00.00 WIB
function getRemaining(target) {
    const seconds = Math.max(0, Math.floor((new Date(target.includes("T") ? target : `${target}T00:00:00+07:00`) - new Date()) / 1000));

    return [
        { label: "Hari", value: Math.floor(seconds / 86400) },
        { label: "Jam", value: Math.floor(seconds / 3600) % 24 },
        { label: "Menit", value: Math.floor(seconds / 60) % 60 },
        { label: "Detik", value: seconds % 60 }
    ];
}

export default function Countdown({ target, className = "", boxClass = "", numberClass = "", labelClass = "" }) {
    const [remaining, setRemaining] = useState(() => getRemaining(target));

    useEffect(() => {
        const interval = setInterval(() => setRemaining(getRemaining(target)), 1000);

        return () => clearInterval(interval);
    }, [target]);

    return (
        <>
            <div className={`grid grid-cols-4 ${className}`}>
                {remaining.map((item) => (
                    <div key={item.label} className={boxClass}>
                        <div className={`overflow-hidden tabular-nums ${numberClass}`}>
                            <motion.div
                                key={item.value}
                                initial={{ y: "-60%", opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.35 }}
                            >
                                {String(item.value).padStart(2, "0")}
                            </motion.div>
                        </div>
                        <div className={labelClass}>{item.label}</div>
                    </div>
                ))}
            </div>
        </>
    );
}
