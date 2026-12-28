import { animate, AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import daftarTema from "../constants/tema";

const pratinjau = import.meta.glob("../assets/pratinjau/*.webp", { eager: true, import: "default" });
const jumlah = daftarTema.length;

// Membuat urutan melingkar: setelah tema terakhir kembali ke tema pertama
function getUrutan(nilai) {
    return ((Math.round(nilai) % jumlah) + jumlah) % jumlah;
}

// Satu HP di rak. posisi = tema yang sedang di tengah, bernilai pecahan saat rak digeser
function Phone({ tema, index, posisi, isActive, isPlaying, handleSelect }) {
    const jarak = useTransform(posisi, (nilai) => ((((index - nilai + jumlah / 2) % jumlah) + jumlah) % jumlah) - jumlah / 2);
    const x = useTransform(jarak, (nilai) => `calc(${Math.max(-1, Math.min(1, nilai)) * 36 + nilai * 46}% + ${nilai} * var(--renggang))`);
    const z = useTransform(jarak, [-4, 0, 4], [-520, 0, -520]);
    const rotateY = useTransform(jarak, [-1, 0, 1], [44, 0, -44]);
    const opacity = useTransform(jarak, [-4.6, -3.6, 3.6, 4.6], [0, 1, 1, 0]);
    const zIndex = useTransform(jarak, (nilai) => Math.round(20 - Math.abs(nilai) * 2));

    return (
        <>
            <motion.div
                style={{ x, z, rotateY, opacity, zIndex }}
                className="@container absolute inset-0 overflow-hidden rounded-[2rem] border-[7px] border-[#111] bg-[#111] shadow-[0_30px_60px_-10px_#0007]"
                onClick={() => handleSelect(jarak.get())}
            >
                <img
                    src={pratinjau[`../assets/pratinjau/${tema.path}.webp`]}
                    alt=""
                    draggable="false"
                    style={{ background: tema.latar }}
                    className={`size-full rounded-[1.55rem] object-cover select-none ${isActive ? "" : "cursor-pointer"}`}
                />
                {/* Undangan asli selebar HP (390px), dikecilkan supaya pas. tan(atan2(a, b)) = a dibagi b */}
                {isPlaying && (
                    <iframe src={`/${tema.path}`} title={`Tema ${tema.nama}`} allow="autoplay" className="absolute top-0 left-0 h-[722px] w-[390px] origin-top-left scale-[tan(atan2(100cqw,390px))] bg-white" />
                )}
            </motion.div>
        </>
    );
}

// Rak 12 tema: digeser dengan jari, mouse, tombol, atau panah keyboard. Warna dan huruf halaman mengikuti tema di tengah
export default function ThemeCarousel() {
    const reducedMotion = useReducedMotion();
    // Tema yang tadi dibuka, dibaca dari akhir link (misalnya /#pantai)
    const [dituju] = useState(() => daftarTema.findIndex((item) => window.location.hash === `#${item.path}`));
    const awal = Math.max(dituju, 0);
    const posisi = useMotionValue(reducedMotion || dituju > -1 ? awal : -3);
    const panningRef = useRef(false);
    const [active, setActive] = useState(awal);
    const [playing, setPlaying] = useState(false);
    const tema = daftarTema[active];

    useMotionValueEvent(posisi, "change", (nilai) => {
        const urutan = getUrutan(nilai);

        if (urutan !== active) {
            setActive(urutan);
            setPlaying(false);
        }
    });

    // Memutar rak sampai tema yang dituju ada di tengah
    function handleMove(tujuan) {
        animate(posisi, Math.round(tujuan), reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 18 });
    }

    // Mencatat tema yang dibuka di akhir link, supaya tombol kembali berhenti di rak pada tema ini
    function handleOpen() {
        window.history.replaceState(window.history.state, "", `#${tema.path}`);
    }

    // Ketuk HP di samping untuk memindahkannya ke tengah. Selesai menggeser tidak dihitung mengetuk
    function handleSelect(jarak) {
        if (!panningRef.current) {
            handleMove(posisi.get() + jarak);
        }
    }

    return (
        <>
            <motion.section
                aria-label="Pilihan tema"
                className="relative overflow-hidden pt-[max(8.5rem,14vw)] pb-16 font-outfit"
                initial={false}
                animate={{ backgroundColor: tema.latar, color: tema.teks }}
                transition={{ duration: 0.6 }}
                onViewportEnter={() => handleMove(awal)}
                viewport={{ once: true, amount: 0.25 }}
                onKeyDown={(e) => {
                    if (e.key === "ArrowRight") handleMove(posisi.get() + 1);
                    if (e.key === "ArrowLeft") handleMove(posisi.get() - 1);
                }}
            >
                <div id="tema" className="scroll-mt-4 px-5 text-center">
                    <h2 className="font-bagel text-4xl leading-none sm:text-6xl">Masih ada 12 tema lain</h2>
                    <p className="mt-3 text-lg">Geser raknya, lalu coba yang kamu suka.</p>
                </div>

                {/* Rak HP */}
                <motion.div
                    className="mt-8 cursor-grab lg:mt-5 touch-pan-y perspective-[1300px] [--renggang:0%] active:cursor-grabbing lg:[--renggang:18%]"
                    onPointerDownCapture={() => { panningRef.current = false; }}
                    onPanStart={() => { panningRef.current = true; }}
                    onPan={(e, info) => posisi.set(posisi.get() - info.delta.x / 150)}
                    onPanEnd={(e, info) => handleMove(posisi.get() - info.velocity.x / 900)}
                >
                    <div className="relative mx-auto aspect-[225/404] h-[404px] transform-3d lg:h-[clamp(17rem,47svh,34rem)]">
                        {daftarTema.map((item, index) => (
                            <Phone key={item.path} tema={item} index={index} posisi={posisi} isActive={index === active} isPlaying={playing && index === active} handleSelect={handleSelect} />
                        ))}
                    </div>
                </motion.div>

                {/* Keterangan tema yang ada di tengah */}
                <div className="mx-auto mt-8 flex max-w-3xl lg:mt-4 items-center justify-between gap-3 px-5">
                    <button type="button" aria-label="Tema sebelumnya" onClick={() => handleMove(posisi.get() - 1)} className="grid size-13 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-current transition-transform active:scale-90">
                        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                    </button>
                    <div className="grid h-36 min-w-0 flex-1 place-content-center text-center sm:h-28" aria-live="polite">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={tema.path} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.2 }}>
                                <h3 className={`text-[clamp(2rem,9vw,2.5rem)] leading-[1.05] sm:text-6xl ${tema.font}`}>{tema.nama}</h3>
                                <p className="mt-2 text-lg leading-snug">{tema.ket}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <button type="button" aria-label="Tema berikutnya" onClick={() => handleMove(posisi.get() + 1)} className="grid size-13 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-current transition-transform active:scale-90">
                        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3 px-5">
                    <Link to={`/${tema.path}`} onClick={handleOpen} className="rounded-full px-8 py-3.5 text-lg font-bold transition-transform hover:scale-105 active:scale-95" style={{ background: tema.teks, color: tema.latar }}>Buka tema ini</Link>
                    <button type="button" onClick={() => setPlaying(!playing)} className="hidden cursor-pointer rounded-full border-2 border-current px-8 py-3 text-lg font-bold transition-transform hover:scale-105 active:scale-95 lg:block">
                        {playing ? "Berhenti" : "Coba di sini"}
                    </button>
                </div>
            </motion.section>
        </>
    );
}
