import { AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import musik from "../assets/musik/contoh.wav";
import daftarTema from "../constants/tema";
import Particles from "./Particles";
import TapBurst from "./TapBurst";

const pratinjau = import.meta.glob("../assets/pratinjau/*.webp", { eager: true, import: "default" });

// Laptop saja: mengisi sisi kiri dan kanan undangan dengan warna temanya, nama tema, dan tema berikutnya
function ThemeSides() {
    const { pathname, search } = useLocation();
    const urutan = daftarTema.findIndex((item) => `/${item.path}` === pathname);
    const tema = daftarTema[urutan];
    const berikutnya = daftarTema[(urutan + 1) % daftarTema.length];

    if (!tema) {
        return null;
    }

    return (
        <>
            <div className="hidden lg:block" style={{ color: tema.teks }}>
                <img src={pratinjau[`../assets/pratinjau/${tema.path}.webp`]} alt="" className="pointer-events-none fixed inset-0 -z-10 size-full scale-125 object-cover opacity-70 blur-3xl" />
                <div className="pointer-events-none fixed inset-0 -z-10 opacity-60" style={{ background: tema.latar }} />

                <div className="fixed bottom-10 left-10 z-10 w-[calc(50vw-320px)] max-w-80">
                    <h2 className={`text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.05] ${tema.font}`}>{tema.nama}</h2>
                    <p className="mt-3 font-outfit text-lg leading-snug">{tema.ket}</p>
                    <Link to={`/#${tema.path}`} className="mt-5 inline-block py-2 font-outfit underline underline-offset-4">Kembali ke semua tema</Link>
                </div>

                <Link to={{ pathname: `/${berikutnya.path}`, search }} className="group fixed right-10 bottom-10 z-10 w-[calc(50vw-320px)] max-w-36 font-outfit">
                    <img
                        src={pratinjau[`../assets/pratinjau/${berikutnya.path}.webp`]}
                        alt=""
                        className="w-full rounded-2xl border-4 border-black/80 shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-3"
                    />
                    <span className="mt-3 block text-sm">Berikutnya</span>
                    <span className="block leading-snug font-bold">{berikutnya.nama}</span>
                </Link>
            </div>
        </>
    );
}

// Kerangka semua tema: cover, nama tamu dari link, dan musik.
// opening = adegan pembuka selebar layar, panel = isi sisi kiri di laptop (undangan pindah ke kanan)
export default function InvitationLayout({ title, cover: Cover, opening: Opening, panel: Panel, className, outerClass, musicClass, musicPosition = "bottom-5", music = musik, particles, burstColors = ["#ff5d8f", "#ffc94d", "#8b6cff"], children }) {
    const [searchParams] = useSearchParams();
    const [opened, setOpened] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [bursts, setBursts] = useState([]);
    const audioRef = useRef(null);

    const guestName = searchParams.get("to")?.trim().slice(0, 80) || "Tamu Undangan";

    useEffect(() => {
        document.title = title;
    }, [title]);

    // Mengunci scroll selama undangan belum dibuka
    useEffect(() => {
        document.body.style.overflow = opened ? "" : "hidden";

        return () => {
            document.body.style.overflow = "";
        };
    }, [opened]);

    // Membuka undangan dan menyalakan musik
    function handleOpen() {
        window.scrollTo({ top: 0, behavior: "instant" });
        setOpened(true);
        audioRef.current?.play().catch(() => { });
    }

    // Memunculkan hati di titik yang diketuk
    function handleTap(e) {
        if (!e.clientX && !e.clientY) {
            return;
        }

        setBursts((previous) => [...previous.slice(-4), { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY }]);
    }

    // Menyalakan atau mematikan musik
    function handleMusic() {
        if (playing) {
            audioRef.current?.pause();
        } else {
            audioRef.current?.play().catch(() => { });
        }
    }

    return (
        <>
            <div className={`relative isolate min-h-svh ${outerClass}`} onClick={handleTap}>
                <audio
                    ref={audioRef}
                    src={music}
                    loop
                    preload="auto"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                />

                <TapBurst bursts={bursts} colors={burstColors} />
                {particles && <Particles type={particles} full={Boolean(Panel)} />}
                {!Panel && <ThemeSides />}

                <AnimatePresence>
                    {!opened && <Cover key="cover" guestName={guestName} handleOpen={handleOpen} />}
                </AnimatePresence>

                {/* Isi undangan baru dimuat setelah dibuka */}
                {opened && (
                    <>
                        {Opening && <Opening guestName={guestName} />}

                        <div className={Panel ? "lg:grid lg:grid-cols-[minmax(0,1fr)_480px]" : ""}>
                            {Panel && <Panel />}
                            <main className={`relative mx-auto w-full max-w-[480px] overflow-x-clip ${Panel ? "lg:shadow-[-24px_0_48px_-24px_#0008]" : ""} ${className}`}>{children}</main>
                        </div>

                        <div className={`pointer-events-none fixed inset-x-0 z-20 mx-auto flex max-w-[480px] justify-end px-5 ${Panel ? "lg:mr-0" : ""} ${musicPosition}`}>
                            <button
                                type="button"
                                onClick={handleMusic}
                                aria-label={playing ? "Matikan musik" : "Nyalakan musik"}
                                className={`pointer-events-auto grid size-12 cursor-pointer place-items-center shadow-lg ${musicClass}`}
                            >
                                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                                    {playing
                                        ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                                        : <path d="M7 4.500v15L20 12z" />}
                                </svg>
                            </button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
