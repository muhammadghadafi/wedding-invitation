import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import cincin from "../assets/foto/cincin.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import pantai from "../assets/foto/pantai.jpg";
import senja from "../assets/foto/senja.jpg";
import InvitationLayout from "../components/InvitationLayout";
import { GuestCard } from "../components/Scene";
import ThemeSections from "../components/ThemeSections";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "cursor-pointer rounded-full border-2 border-[#3a0d1c] bg-[#ffe45c] px-6 py-3 font-bold text-[#3a0d1c] shadow-[0_4px_0_#3a0d1c] active:translate-y-1 active:shadow-none";
const kotak = "bg-[repeating-conic-gradient(#ff9cc2_0_25%,#ffd0e1_0_50%)] bg-size-[56px_56px]";
const strip = [
    { foto: pantai, posisi: "50% 30%" },
    { foto: senja, posisi: "50% 82%" },
    { foto: gandengan, posisi: "58% 50%" },
    { foto: cincin, posisi: "32% 50%" }
];

// Stiker yang bisa ditempel di foto
const stiker = {
    hati: <path d="M50 90C8 60 4 38 10 24 18 6 42 8 50 28 58 8 82 6 90 24 96 38 92 60 50 90Z" fill="#e8274b" />,
    bunga: <>{[0, 72, 144, 216, 288].map((sudut) => <circle key={sudut} cx="50" cy="26" r="20" fill="#fff" transform={`rotate(${sudut} 50 50)`} />)}<circle cx="50" cy="50" r="15" fill="#ffc21a" /></>,
    bintang: <path d="M50 6L63 36L95 39L71 61L78 93L50 76L22 93L29 61L5 39L37 36Z" fill="#ffe45c" />,
    ceri: <><path d="M34 66C38 40 52 22 74 12C74 36 72 48 68 62" fill="none" stroke="#1f8a4c" strokeWidth="6" /><circle cx="32" cy="72" r="19" fill="#e8274b" /><circle cx="70" cy="74" r="19" fill="#e8274b" /><circle cx="26" cy="66" r="5" fill="#fff" /><circle cx="64" cy="68" r="5" fill="#fff" /></>,
    pita: <path d="M50 46C30 18 8 20 8 34C8 52 12 66 24 64C34 62 42 56 46 54L34 92L50 74L66 92L54 54C58 56 66 62 76 64C88 66 92 52 92 34C92 20 70 18 50 46Z" fill="#3b7bff" />,
    senyum: <><circle cx="50" cy="50" r="42" fill="#ffc21a" /><path d="M36 36v10M64 36v10M28 58c8 22 36 22 44 0" fill="none" stroke="#3a0d1c" strokeWidth="7" strokeLinecap="round" /></>
};

function Stiker({ jenis, className = "" }) {
    return (
        <>
            <svg viewBox="-4 -4 108 108" className={className} stroke="#3a0d1c" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">{stiker[jenis]}</svg>
        </>
    );
}

// Cover: tirai photobooth
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden font-outfit text-lg text-[#3a0d1c]" exit={{ opacity: 0 }} transition={{ duration: 0.1, delay: 1 }}>
                {["left", "right"].map((sisi) => (
                    <motion.div
                        key={sisi}
                        className={`absolute inset-y-0 w-1/2 bg-[repeating-linear-gradient(90deg,#c9163b_0_14px,#e8274b_14px_34px,#f5546f_34px_42px)] ${sisi === "left" ? "left-0 origin-left" : "right-0 origin-right"}`}
                        exit={{ scaleX: 0.06 }}
                        transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
                    />
                ))}
                <motion.div className="absolute inset-x-0 top-0 border-b-4 border-[#3a0d1c] bg-[#ffe45c] py-5 text-center" exit={{ y: "-100%" }} transition={{ duration: 0.5 }}>
                    <p className="font-bagel text-4xl">PHOTOBOOTH</p>
                    <div className="mt-2 flex justify-center gap-3">
                        {Array.from({ length: 9 }, (_, index) => <motion.span key={index} className="size-3 rounded-full border-2 border-[#3a0d1c] bg-white" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1, delay: index * 0.11, repeat: Infinity }} />)}
                    </div>
                </motion.div>
                <motion.div className="flex h-full items-center justify-center px-7 pt-20 text-center" exit={{ scale: 0 }} transition={{ duration: 0.4 }}>
                    <GuestCard guestName={guestName} handleOpen={handleOpen} className="w-full -rotate-2 rounded-3xl border-4 border-[#3a0d1c] bg-white p-7 shadow-[8px_8px_0_#3a0d1c]" sapaan="Spesial buat" nameClass="font-bagel text-3xl text-[#c9163b]" buttonClass={tombol}>
                        <h1 className="mb-5 font-bagel text-5xl leading-none">{pria.panggilan}<br />&amp; {wanita.panggilan}</h1>
                    </GuestCard>
                </motion.div>
            </motion.div>
        </>
    );
}

// Hitung mundur, lampu kilat, lalu foto keluar dan bisa dihias
function Booth() {
    const [hitungan, setHitungan] = useState(4);
    const [tempelan, setTempelan] = useState([]);
    const stripRef = useRef(null);
    const selesai = hitungan === 0;

    useEffect(() => {
        if (selesai) {
            return;
        }

        const timeout = setTimeout(() => setHitungan((previous) => previous - 1), 850);

        return () => clearTimeout(timeout);
    }, [hitungan, selesai]);

    // Menempel stiker baru di posisi acak, setelah itu bisa digeser
    function handleSticker(jenis) {
        setTempelan((previous) => [
            ...previous.slice(-19),
            { id: Date.now() + Math.random(), jenis, kiri: 5 + Math.random() * 65, atas: 5 + Math.random() * 75, miring: Math.random() * 50 - 25 }
        ]);
    }

    function handleRepeat() {
        setTempelan([]);
        setHitungan(3);
    }

    return (
        <>
            <section className={`relative flex min-h-svh flex-col items-center overflow-hidden px-4 pt-6 pb-16 ${kotak}`}>
                <h2 className="rounded-full border-2 border-[#3a0d1c] bg-white px-5 py-2 text-center font-bagel text-2xl">{selesai ? "Hias fotonya!" : "Siap, senyum!"}</h2>

                <div className="grid w-full flex-1 place-items-center py-5">
                    <AnimatePresence mode="wait">
                        {!selesai ? (
                            <motion.span key={hitungan} className="font-bagel text-[11rem] leading-none text-[#c9163b]" initial={{ scale: 2.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.25 }}>
                                {hitungan > 3 ? "" : hitungan}
                            </motion.span>
                        ) : (
                            <motion.div
                                key="strip"
                                ref={stripRef}
                                className="relative w-[min(76vw,42svh,340px)] border-2 border-[#3a0d1c] bg-white p-3 shadow-[8px_8px_0_#3a0d1c]"
                                initial={{ y: "-120%", rotate: 0 }}
                                animate={{ y: 0, rotate: -3 }}
                                transition={{ duration: 1.8, delay: 0.3, ease: [0.2, 0.8, 0.3, 1] }}
                            >
                                <div className="grid grid-cols-2 gap-2">
                                    {strip.map((item) => <img key={item.foto} src={item.foto} alt="Foto kedua mempelai" draggable={false} className="aspect-square w-full object-cover" style={{ objectPosition: item.posisi }} />)}
                                </div>
                                <p className="pt-3 text-center font-bagel text-xl leading-tight">{pria.panggilan} &amp; {wanita.panggilan}</p>
                                <p className="text-center text-sm">kami mau nikah!</p>
                                {tempelan.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        drag
                                        dragConstraints={stripRef}
                                        dragMomentum={false}
                                        whileDrag={{ scale: 1.3 }}
                                        className="absolute w-16 cursor-grab touch-none"
                                        style={{ left: `${item.kiri}%`, top: `${item.atas}%` }}
                                        initial={{ scale: 3, opacity: 0, rotate: item.miring + 40 }}
                                        animate={{ scale: 1, opacity: 1, rotate: item.miring }}
                                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                                    >
                                        <Stiker jenis={item.jenis} className="w-full drop-shadow-md" />
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {selesai && (
                    <motion.div className="z-1 w-full rounded-3xl border-2 border-[#3a0d1c] bg-white p-3 text-center" initial={{ y: 160, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 1.9 }}>
                        <p className="mb-2">Ketuk stiker, lalu geser di foto.</p>
                        <div className="grid grid-cols-6 gap-1">
                            {Object.keys(stiker).map((jenis) => (
                                <motion.button key={jenis} type="button" whileTap={{ scale: 0.75, rotate: -15 }} onClick={() => handleSticker(jenis)} aria-label={`Tempel stiker ${jenis}`} className="cursor-pointer p-1"><Stiker jenis={jenis} className="w-full" /></motion.button>
                            ))}
                        </div>
                        <button type="button" onClick={handleRepeat} className="mt-1 cursor-pointer py-2 underline underline-offset-4">Foto ulang</button>
                    </motion.div>
                )}

                {/* Lampu kilat */}
                {selesai && <motion.div className="pointer-events-none absolute inset-0 z-10 bg-white" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.7 }} />}
            </section>
        </>
    );
}

const tema = {
    terang: { kotak: "bg-[#fff8ec] text-[#3a0d1c]", tepi: "text-[#fff8ec]" },
    gelap: { kotak: "bg-[#ff9cc2] text-[#3a0d1c]", tepi: "text-[#ff9cc2]" },
    // Tepi seperti kertas yang digunting bergelombang
    Tepi: ({ className }) => (
        <svg viewBox="0 0 400 22" preserveAspectRatio="none" className={`h-6 w-full ${className}`} aria-hidden="true">
            <path d={`M0 22${Array.from({ length: 8 }, (_, i) => `C${i * 50} -6 ${i * 50 + 50} -6 ${i * 50 + 50} 22`).join("")}Z`} fill="currentColor" />
        </svg>
    ),
    Lambang: ({ children }) => (
        <div className="relative mx-auto grid size-36 place-items-center">
            <Stiker jenis={children === pria.panggilan[0] ? "bintang" : "hati"} className="napas absolute inset-0 size-full" />
            <span className={`relative font-bagel text-5xl ${children === pria.panggilan[0] ? "" : "text-white"}`}>{children}</span>
        </div>
    ),
    gosok: ["#3b7bff", "#ffffff"],
    judul: "font-bagel text-[#b01035]",
    nama: "font-bagel text-[#1f52c9]",
    bingkai: "-rotate-2 rounded-3xl border-4 border-[#3a0d1c] shadow-[8px_8px_0_#e8274b]",
    kotakAngka: "rounded-2xl border-2 border-[#3a0d1c] bg-white",
    kartu: "rounded-3xl border-2 border-[#3a0d1c] bg-white py-9 shadow-[6px_6px_0_#3a0d1c]",
    tombol,
    cerita: "kartu",
    kartuCerita: "rounded-3xl border-2 border-[#3a0d1c] bg-[#ffe45c] shadow-[6px_6px_0_#3a0d1c]",
    galeri: "polaroid",
    input: "rounded-2xl border-2 border-[#3a0d1c] bg-white",
    ucapan: "rounded-2xl border-2 border-[#3a0d1c] bg-white px-4 py-3"
};

export default function Photobooth() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-[#ffd0e1]"
                className="bg-[#fff8ec] font-outfit text-lg leading-snug text-[#3a0d1c]"
                musicClass="rounded-full border-2 border-[#3a0d1c] bg-[#ffe45c] text-[#3a0d1c]"
                musicPosition="top-4"
                burstColors={["#e8274b", "#ffe45c", "#3b7bff"]}
            >
                <Booth />
                <ThemeSections tema={tema} />
            </InvitationLayout>
        </>
    );
}
