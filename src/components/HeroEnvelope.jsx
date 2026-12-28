import { motion, useAnimate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import rumah from "../assets/adat/rumah.webp";
import bungaHijau from "../assets/wanita/bunga-1-hijau.webp";
import sudutHijau from "../assets/wanita/sudut-hijau.webp";
import { shared, versiA, versiB } from "../constants/pesanan";
import { SongketBand, SongketField } from "./Songket";

const { pria, wanita } = shared;

// Bahan amplop tiap pihak: warna kertas, huruf, dan data acaranya
const bahan = {
    wanita: {
        pasangan: `${wanita.panggilan} & ${pria.panggilan}`,
        inisial: `${wanita.panggilan[0]}&${pria.panggilan[0]}`,
        acara: versiA.acara[0],
        kertas: "#faf6ea", samping: "#ece5cf", tutup: "#c9d8b6", dalam: "#4d6a39", garis: "#c9a66b", tinta: "#2e3a29",
        segel: ["#e6c88f", "#b98d4a", "#8a6430"],
        undangan: "#fbfcf6", judul: "#4d6a39",
        fontNama: "font-vibes", fontJudul: "font-playfair italic"
    },
    pria: {
        pasangan: `${pria.panggilan} & ${wanita.panggilan}`,
        inisial: `${pria.panggilan[0]}&${wanita.panggilan[0]}`,
        acara: versiB.acara[0],
        kertas: "#f7ecd8", samping: "#e8d8b8", tutup: "#7a1f1f", dalam: "#4a1010", garis: "#d4af37", tinta: "#2a0f0f",
        segel: ["#f6dd8c", "#d4af37", "#9a7618"],
        undangan: "#5c1717", judul: "#f3d77c",
        fontNama: "font-parisienne", fontJudul: "font-cinzel font-bold"
    }
};

// Motif di bagian dalam amplop: bunga untuk pihak wanita, songket untuk pihak pria
function MotifDalam({ pihak }) {
    if (pihak === "pria") {
        return <SongketField className="text-songket/50" />;
    }

    return (
        <>
            {[8, 30, 52, 74, 96].map((kiri, index) => (
                <img key={kiri} src={bungaHijau} alt="" className="absolute w-[24%] -translate-x-1/2 opacity-60" style={{ left: `${kiri}%`, top: index % 2 ? "26%" : "-6%" }} />
            ))}
        </>
    );
}

// Perangko bergerigi dengan cap pos yang memuat kota dan tanggal acara
function Perangko({ pihak, gaya }) {
    const kota = gaya.acara.alamat.split(", ").pop();

    return (
        <>
            <div className="absolute top-[7%] right-[4.5%] w-[15%]">
                <svg viewBox="0 0 120 150" className="w-full drop-shadow-sm">
                    <rect width="120" height="150" fill="#fffdf6" />
                    <rect width="120" height="150" fill="none" stroke={gaya.kertas} strokeWidth="11" strokeDasharray="0 15" strokeLinecap="round" />
                    <rect x="13" y="13" width="94" height="124" fill={pihak === "pria" ? "#7a1f1f" : "#dfe9d3"} />
                    <image href={pihak === "pria" ? rumah : bungaHijau} x="18" y={pihak === "pria" ? 40 : 22} width="84" height={pihak === "pria" ? 54 : 84} />
                    <text x="60" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill={pihak === "pria" ? "#f3d77c" : "#4d6a39"} className="font-outfit">INDONESIA</text>
                </svg>
            </div>
            <motion.svg
                viewBox="0 0 220 120"
                className="absolute top-[6%] right-[13%] w-[30%] overflow-visible"
                fill="none"
                stroke={gaya.tinta}
                strokeWidth="2.5"
                initial={{ scale: 1.7, opacity: 0, rotate: -4 }}
                animate={{ scale: 1, opacity: 0.6, rotate: -11 }}
                transition={{ duration: 0.28, delay: 0.7, ease: [0.6, 0, 0.9, 0.4] }}
            >
                <circle cx="60" cy="60" r="52" />
                <circle cx="60" cy="60" r="34" />
                <path d="M122 34q14-10 28 0t28 0 28 0M122 52q14-10 28 0t28 0 28 0M122 70q14-10 28 0t28 0 28 0M122 88q14-10 28 0t28 0 28 0" />
                <g fill={gaya.tinta} stroke="none" textAnchor="middle" className="font-outfit">
                    <text x="60" y="57" fontSize="21" fontWeight="700">{gaya.acara.tanggal}</text>
                    <text x="60" y="74" fontSize="11">{gaya.acara.bulan}</text>
                    <path id={`cap-${pihak}`} d="M18 60a42 42 0 0 1 84 0" fill="none" />
                    <text fontSize="12" letterSpacing="1.5"><textPath href={`#cap-${pihak}`} startOffset="50%">{kota.toUpperCase()}</textPath></text>
                </g>
            </motion.svg>
        </>
    );
}

// Sisi depan amplop: nama tamu tertulis satu huruf demi satu huruf mengikuti ketikan
function SisiDepan({ nama, pihak, gaya }) {
    const tertulis = nama || "Nama kamu";
    // Nama panjang ditulis dua baris supaya hurufnya tetap besar
    const panjang = tertulis.length > 22;

    return (
        <>
            <div className="absolute inset-0 translate-z-px overflow-hidden rounded-[1.8cqw] shadow-2xl backface-hidden" style={{ background: gaya.kertas, color: gaya.tinta }}>
                {/* Bayangan lipatan di balik kertas */}
                <svg viewBox="0 0 600 400" className="absolute inset-0 size-full" fill="none" stroke="#000" strokeOpacity=".05" strokeWidth="3"><path d="M0 0l300 222L600 0M0 400l236-226M600 400L364 174" /></svg>

                {pihak === "pria"
                    ? <div className="absolute bottom-0 left-0 w-[200%] origin-bottom-left scale-50 lg:w-[134%] lg:scale-75 [&_.geser-pita]:animate-none"><SongketBand className="bg-minang text-songket" /></div>
                    : <img src={sudutHijau} alt="" className="absolute -bottom-[9%] -left-[5%] w-[40%] -rotate-90" />}

                <div className="absolute top-[8%] left-[5%] leading-tight">
                    <p className={`text-[max(13px,3.4cqw)] ${gaya.fontJudul}`} style={{ color: pihak === "pria" ? "#7a1f1f" : gaya.judul }}>{gaya.pasangan}</p>
                    <p className="mt-1 text-[max(10px,2.2cqw)]">{gaya.acara.alamat}</p>
                </div>

                <Perangko key={pihak} pihak={pihak} gaya={gaya} />

                <div className="absolute top-[43%] right-[6%] left-[33%]">
                    <p className="text-[max(11px,2.6cqw)]">Kepada Yth.</p>
                    <p
                        className={`border-b border-dashed border-current/40 pb-[0.6cqw] ${panjang ? "leading-[1.1] text-balance wrap-anywhere" : "leading-[1.25] whitespace-nowrap"} ${gaya.fontNama} ${nama ? "" : "opacity-40"}`}
                        style={{ fontSize: panjang ? `min(7cqw, ${215 / tertulis.length}cqw)` : `min(9.5cqw, ${130 / tertulis.length}cqw)` }}
                    >
                        {[...tertulis].map((huruf, index) => (
                            <motion.span key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>{huruf}</motion.span>
                        ))}
                    </p>
                    <p className="mt-[1cqw] text-[max(11px,2.6cqw)]">di tempat</p>
                </div>
            </div>
        </>
    );
}

// Sisi belakang amplop. Urutan lapisan memakai jarak 3D (translateZ): isi, kartu undangan, saku, lalu tutup bersegel
function SisiBelakang({ pihak, gaya }) {
    return (
        <>
            <div className="absolute inset-0 rotate-y-180 transform-3d">
                <div className="absolute inset-0 translate-z-px overflow-hidden rounded-[1.8cqw]" style={{ background: gaya.dalam }}><MotifDalam pihak={pihak} /></div>

                {/* Kartu undangan yang keluar dari amplop */}
                <div className="absolute inset-x-[4%] inset-y-[4%] translate-z-0.5 transform-3d">
                    <div className="kartu relative grid size-full place-content-center overflow-hidden rounded-[1cqw] text-center shadow-xl" style={{ background: gaya.undangan, color: gaya.judul }}>
                        {pihak === "pria"
                            ? <SongketField className="text-songket/20" />
                            : <><img src={sudutHijau} alt="" className="absolute -top-[6%] -left-[4%] w-[34%]" /><img src={sudutHijau} alt="" className="absolute -right-[4%] -bottom-[6%] w-[34%] rotate-180" /></>}
                        <div className="absolute inset-[2.2cqw] border" style={{ borderColor: gaya.garis }} />
                        <p className="relative font-playfair text-[2.6cqw] tracking-[0.2em] uppercase">The Wedding of</p>
                        <p className={`relative mt-[1cqw] text-[8cqw] leading-none ${gaya.fontJudul}`}>{gaya.pasangan}</p>
                    </div>
                </div>

                {/* Saku depan */}
                <svg viewBox="0 0 600 400" className="absolute inset-0 size-full translate-z-[3px]">
                    <path d="M0 6L284 216Q300 228 316 216L600 6V389Q600 400 589 400H11Q0 400 0 389Z" fill={gaya.samping} />
                    <path d="M3 397L280 190Q300 176 320 190L597 397Q595 400 589 400H11Q5 400 3 397Z" fill={gaya.kertas} stroke={gaya.garis} strokeOpacity=".6" strokeWidth="1.5" />
                </svg>

                {/* Tutup berengsel di tepi atas: luar bersegel, dalam bermotif */}
                <div className="tutup absolute inset-x-0 top-0 h-[60%] origin-top transform-3d">
                    <div className="absolute inset-0 translate-z-1 transform-3d backface-hidden">
                        <svg viewBox="0 0 600 240" className="size-full overflow-visible drop-shadow-[0_6px_8px_#0004]">
                            <path d="M10 0H590Q604 2 593 13L322 226Q300 243 278 226L7 13Q-4 2 10 0Z" fill={gaya.tutup} stroke={gaya.garis} strokeWidth="2" />
                        </svg>
                        <div
                            className="absolute top-[92%] left-1/2 grid size-[16cqw] -translate-1/2 place-items-center rounded-[48%_52%_55%_45%/53%_47%_53%_47%] font-cinzel text-[4.4cqw] font-bold"
                            style={{ background: `radial-gradient(circle at 34% 28%, ${gaya.segel[0]}, ${gaya.segel[1]} 55%, ${gaya.segel[2]})`, color: gaya.segel[2], boxShadow: `inset 0 0 0 1.3cqw ${gaya.segel[1]}, inset 0 0 1.4cqw 1.4cqw ${gaya.segel[2]}88, 0 0.8cqw 1.6cqw #0006` }}
                        >
                            {gaya.inisial}
                        </div>
                    </div>
                    <div className="absolute inset-0 rotate-y-180 overflow-hidden backface-hidden [clip-path:polygon(0_0,100%_0,53%_95%,50%_99%,47%_95%)]" style={{ background: gaya.dalam }}><MotifDalam pihak={pihak} /></div>
                </div>
            </div>
        </>
    );
}

// Amplop 3D di halaman depan. Miring mengikuti kursor. Saat membuka = true: berbalik, segel terangkat, kartu keluar, lalu handleSelesai
export default function HeroEnvelope({ nama, pihak, membuka, handleSelesai }) {
    const [scope, animate] = useAnimate();
    const kursorX = useMotionValue(0);
    const kursorY = useMotionValue(0);
    const rotateY = useSpring(useTransform(kursorX, [-1, 1], [-20, 16]), { stiffness: 60, damping: 14 });
    const rotateX = useSpring(useTransform(kursorY, [-1, 1], [14, -8]), { stiffness: 60, damping: 14 });
    const gaya = bahan[pihak];

    useEffect(() => {
        function handlePointer(e) {
            if (e.pointerType === "mouse" && !membuka) {
                kursorX.set((e.clientX / window.innerWidth) * 2 - 1);
                kursorY.set((e.clientY / window.innerHeight) * 2 - 1);
            }
        }

        window.addEventListener("pointermove", handlePointer);

        return () => window.removeEventListener("pointermove", handlePointer);
    }, [membuka, kursorX, kursorY]);

    // Gambar kedua pihak dimuat lebih dulu, supaya tidak kosong saat pihaknya diganti
    useEffect(() => {
        [rumah, bungaHijau, sudutHijau].forEach((src) => {
            new Image().src = src;
        });
    }, []);

    // Urutan adegan membuka amplop. at = detik mulai tiap gerakan
    useEffect(() => {
        if (!membuka) {
            return;
        }

        const box = scope.current.querySelector(".amplop").getBoundingClientRect();
        const keTengah = {
            x: window.innerWidth / 2 - (box.left + box.width / 2),
            y: window.innerHeight / 2 - (box.top + box.height / 2) + box.height * 0.25
        };

        kursorX.set(0.1);
        kursorY.set(0.27);
        animate([
            [".amplop", keTengah, { duration: 0.7, ease: "easeInOut", at: 0 }],
            [".balik", { rotateY: 180 }, { duration: 0.85, ease: [0.5, 0, 0.2, 1], at: 0.1 }],
            [".tutup", { rotateX: 180 }, { duration: 0.6, ease: "easeInOut", at: 1 }],
            [".kartu", { y: "-78%" }, { duration: 0.65, ease: [0.3, 0, 0.2, 1], at: 1.45 }],
            [".banjir", { clipPath: "circle(120% at 50% 40%)" }, { duration: 0.7, ease: [0.7, 0, 0.5, 1], at: 2 }]
        ]).then(handleSelesai);
        // Adegan hanya dijalankan sekali, saat amplop mulai dibuka
        // oxlint-disable-next-line react-hooks/exhaustive-deps
    }, [membuka]);

    return (
        <>
            <div ref={scope} aria-hidden="true">
                {/* Warna undangan yang memenuhi layar di akhir adegan */}
                <div className="banjir pointer-events-none fixed inset-0 z-50" style={{ background: gaya.undangan, clipPath: "circle(0% at 50% 40%)" }} />

                <div className="amplop relative z-40">
                    <motion.div
                        className="mx-auto w-full [container-type:inline-size] lg:max-w-[100svh]"
                        initial={{ y: -90, rotate: -9, opacity: 0 }}
                        animate={{ y: 0, rotate: 0, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 70, damping: 13 }}
                    >
                        <div className={membuka ? "" : "apung"}>
                            <div className="perspective-[1300px]">
                                <motion.div style={{ rotateX, rotateY }} className="transform-3d">
                                    <div className="balik relative aspect-[3/2] transform-3d">
                                        <SisiDepan nama={nama} pihak={pihak} gaya={gaya} />
                                        <SisiBelakang pihak={pihak} gaya={gaya} />
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
}
