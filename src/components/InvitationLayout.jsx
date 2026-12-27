import { AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import musik from "../assets/musik/contoh.wav";
import Particles from "./Particles";
import TapBurst from "./TapBurst";

// Kerangka semua tema: cover, nama tamu dari link, dan musik
export default function InvitationLayout({ title, cover: Cover, className, outerClass, musicClass, musicPosition = "bottom-5", music = musik, particles, burstColors = ["#ff5d8f", "#ffc94d", "#8b6cff"], children }) {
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
        window.scrollTo(0, 0);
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
            <div className={`min-h-svh ${outerClass}`} onClick={handleTap}>
                <audio
                    ref={audioRef}
                    src={music}
                    loop
                    preload="auto"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                />

                <TapBurst bursts={bursts} colors={burstColors} />
                {particles && <Particles type={particles} />}

                <AnimatePresence>
                    {!opened && <Cover key="cover" guestName={guestName} handleOpen={handleOpen} />}
                </AnimatePresence>

                {/* Isi undangan baru dimuat setelah dibuka */}
                {opened && (
                    <>
                        <main className={`mx-auto max-w-[480px] overflow-x-clip ${className}`}>{children}</main>

                        <div className={`pointer-events-none fixed inset-x-0 z-20 mx-auto flex max-w-[480px] justify-end px-5 ${musicPosition}`}>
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
