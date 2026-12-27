import { motion } from "motion/react";
import InvitationLayout from "../components/InvitationLayout";
import { GuestCard, Layer, Parallax } from "../components/Scene";
import ThemeSections from "../components/ThemeSections";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "rounded-sm bg-[#b5702c] px-7 py-3 font-bold text-white transition-colors hover:bg-[#8c521b]";
const bentukAwan = "M20 92C2 78 14 52 38 58C34 26 76 14 92 40C104 12 150 14 152 46C176 32 202 50 194 74C222 66 246 78 282 80C252 100 214 104 188 100C150 112 54 112 20 92Z";
const daun = "M150 6C172 74 288 150 288 262C288 326 248 344 226 344L242 412H58L74 344C52 344 12 326 12 262C12 150 128 74 150 6Z";

// Awan mega mendung: garis bertumpuk dari biru tua ke muda
function Awan({ className = "", terbalik = false }) {
    return (
        <>
            <svg viewBox="-30 -20 340 160" className={`${className} ${terbalik ? "-scale-x-100" : ""}`} aria-hidden="true">
                {[[44, "#1b3764"], [33, "#2b548a"], [22, "#4b7db0"], [11, "#8fb5d6"], [2, "#dcebf5"]].map(([tebal, warna]) => (
                    <path key={tebal} d={bentukAwan} fill="#f4f8fb" stroke={warna} strokeWidth={tebal} strokeLinejoin="round" />
                ))}
            </svg>
        </>
    );
}

// Setengah isi gunungan, nanti dicerminkan
function SetengahPohon() {
    return (
        <>
            <g fill="none" stroke="#e8bd6a" strokeWidth="3" strokeLinecap="round">
                <path d="M150 300C146 250 152 190 150 60" />
                {[[270, 92], [232, 100], [194, 84], [158, 60], [124, 36]].map(([y, lebar]) => (
                    <g key={y}>
                        <path d={`M150 ${y}C${150 + lebar * 0.5} ${y + 8} ${150 + lebar} ${y - 4} ${150 + lebar} ${y - 26}C${150 + lebar} ${y - 44} ${150 + lebar - 24} ${y - 44} ${150 + lebar - 24} ${y - 28}C${150 + lebar - 24} ${y - 18} ${150 + lebar - 12} ${y - 18} ${150 + lebar - 12} ${y - 26}`} />
                        <path d={`M${150 + lebar * 0.42} ${y + 3}C${150 + lebar * 0.44} ${y - 14} ${150 + lebar * 0.3} ${y - 20} ${150 + lebar * 0.24} ${y - 10}`} />
                        <circle cx={150 + lebar * 0.62} cy={y - 12} r="4" fill="#c8453b" stroke="none" />
                    </g>
                ))}
            </g>
            <path d="M150 306h62l14 18h-76zM158 326h60v60h-60z" fill="#7b3f1d" stroke="#e8bd6a" strokeWidth="2.5" />
            <path d="M150 340h18v46h-18zM184 340h20v28h-20z" fill="#f7d58d" />
        </>
    );
}

function Gunungan({ className = "" }) {
    return (
        <>
            <svg viewBox="0 0 300 420" className={className} aria-hidden="true">
                <path d={daun} fill="#2a1410" stroke="#e8bd6a" strokeWidth="5" />
                <path d={daun} fill="none" stroke="#b5702c" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" transform="translate(12 18) scale(.92)" />
                <SetengahPohon />
                <g transform="translate(300 0) scale(-1 1)"><SetengahPohon /></g>
                <path d="M66 392h168" stroke="#e8bd6a" strokeWidth="3" />
            </svg>
        </>
    );
}

// Latar batik kawung
function Kawung() {
    return (
        <>
            <svg className="pointer-events-none absolute inset-0 size-full text-[#e8bd6a]/15" aria-hidden="true">
                <defs>
                    <pattern id="kawung" width="56" height="56" patternUnits="userSpaceOnUse">
                        {[45, 135, 225, 315].map((sudut) => (
                            <g key={sudut} transform={`rotate(${sudut} 28 28)`}>
                                <ellipse cx="28" cy="9" rx="9.500" ry="16" fill="currentColor" />
                                <ellipse cx="28" cy="9" rx="3" ry="9" fill="#132038" />
                            </g>
                        ))}
                        <circle cx="28" cy="28" r="2.500" fill="currentColor" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#kawung)" />
            </svg>
        </>
    );
}

// Cover: gunungan terbelah dua, kiri dan kanan
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden font-philosopher text-[#fbf1dc]" exit={{ opacity: 0 }} transition={{ duration: 0.1, delay: 1.7 }}>
                {["kiri", "kanan"].map((sisi) => (
                    <motion.div
                        key={sisi}
                        className="absolute inset-0 bg-[#132038]"
                        style={{ clipPath: sisi === "kiri" ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)" }}
                        exit={{ x: sisi === "kiri" ? "-60%" : "60%", rotate: sisi === "kiri" ? -8 : 8 }}
                        transition={{ duration: 1.5, delay: 0.3, ease: [0.7, 0, 0.2, 1] }}
                    >
                        <Kawung />
                        <Gunungan className="absolute inset-x-0 top-[6%] mx-auto h-[46%]" />
                    </motion.div>
                ))}
                <motion.div className="relative flex h-full items-end justify-center px-8 pb-[9%] text-center" exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.4 }}>
                    <GuestCard guestName={guestName} handleOpen={handleOpen} className="w-full text-lg" nameClass="text-2xl font-bold" buttonClass={tombol}>
                        <h1 className="mb-5 text-5xl text-[#f0cb80]">{pria.panggilan} &amp; {wanita.panggilan}</h1>
                    </GuestCard>
                </motion.div>
            </motion.div>
        </>
    );
}

// Adegan pembuka: layar wayang menyala, gunungan naik, awan berdatangan
function Scene() {
    return (
        <>
            <section className="relative h-svh min-h-[660px] overflow-hidden bg-[radial-gradient(circle_at_50%_48%,#ffe9b0_0%,#f0b862_26%,#9a5527_52%,#2a1726_78%,#132038_100%)] text-center text-[#fff6e2]">
                <Parallax depth={200} className="absolute inset-x-0 bottom-[14%]">
                    <Layer from={{ y: 420, scale: 0.8, opacity: 0 }} delay={1} duration={2.2}>
                        <Gunungan className="ayun mx-auto h-[50svh] min-h-[320px] origin-bottom drop-shadow-[0_0_30px_#ffdf9a]" />
                    </Layer>
                </Parallax>
                {["kiri", "kanan"].map((sisi) => (
                    <Parallax key={sisi} depth={120} className={`absolute bottom-[8%] ${sisi === "kiri" ? "-left-[16%]" : "-right-[16%]"}`}>
                        <Layer from={{ x: sisi === "kiri" ? -240 : 240, rotate: sisi === "kiri" ? -40 : 40 }} delay={1.9}>
                            <Gunungan className={`h-[34svh] ${sisi === "kiri" ? "rotate-12" : "-rotate-12"}`} />
                        </Layer>
                    </Parallax>
                ))}
                {[
                    { gaya: "-left-[24%] bottom-[10%] w-[78%]", delay: 2.3, dari: -320 },
                    { gaya: "-right-[26%] bottom-[7%] w-[84%]", delay: 2.5, dari: 320, terbalik: true },
                    { gaya: "-left-[12%] -bottom-[3%] w-[88%]", delay: 2.8, dari: -360, terbalik: true },
                    { gaya: "-right-[26%] -bottom-[5%] w-[88%]", delay: 3, dari: 360 },
                    { gaya: "-left-[26%] -top-[3%] w-[62%]", delay: 2.6, dari: -260 },
                    { gaya: "-right-[28%] -top-[2%] w-[58%]", delay: 2.8, dari: 260, terbalik: true }
                ].map((awan, index) => (
                    <Layer key={index} from={{ x: awan.dari }} delay={awan.delay} className={`absolute ${awan.gaya}`}>
                        <div className="melayang" style={{ animationDelay: `${-index * 2}s` }}><Awan terbalik={awan.terbalik} className="w-full" /></div>
                    </Layer>
                ))}
                <Layer from={{ y: -40, opacity: 0 }} delay={3.2} className="absolute inset-x-0 top-[15%] [text-shadow:0_2px_14px_#2a1410]">
                    <p className="text-xl">Kami akan menikah</p>
                    <h2 className="mt-1 text-[3.3rem] leading-tight font-bold">{pria.panggilan} &amp; {wanita.panggilan}</h2>
                    <p className="text-2xl">{undangan.tanggal}</p>
                </Layer>
            </section>
        </>
    );
}

const tema = {
    terang: { kotak: "bg-[#fbf1dc] text-[#3a2016]", tepi: "text-[#fbf1dc]" },
    gelap: { kotak: "bg-[#132038] text-[#fbf1dc]", tepi: "text-[#132038]" },
    // Tepi bergerigi seperti kain jumputan
    Tepi: ({ className }) => (
        <svg viewBox="0 0 400 24" preserveAspectRatio="none" className={`h-6 w-full ${className}`} aria-hidden="true">
            <path d={`M0 24${Array.from({ length: 10 }, (_, i) => `C${i * 40 + 6} 24 ${i * 40 + 16} 10 ${i * 40 + 20} 2C${i * 40 + 24} 10 ${i * 40 + 34} 24 ${i * 40 + 40} 24`).join("")}Z`} fill="currentColor" />
        </svg>
    ),
    Pola: Kawung,
    pakaiAyat: true,
    gosok: ["#b5702c", "#ffffff"],
    // Lambang kelopak kawung
    Lambang: ({ children }) => (
        <div className="relative mx-auto grid size-36 place-items-center">
            <svg viewBox="0 0 140 140" className="putar absolute inset-0 size-full" aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => (
                    <g key={i} transform={`rotate(${i * 45} 70 70)`}>
                        <ellipse cx="70" cy="26" rx="15" ry="24" fill="#132038" stroke="#b5702c" strokeWidth="2" />
                        <ellipse cx="70" cy="22" rx="4" ry="11" fill="#e8bd6a" />
                    </g>
                ))}
                <circle cx="70" cy="70" r="33" fill="#132038" stroke="#e8bd6a" strokeWidth="2.5" />
            </svg>
            <span className="relative text-4xl font-bold text-[#f0cb80]">{children}</span>
        </div>
    ),
    judul: "font-bold text-[#c27c33]",
    nama: "font-bold",
    bingkai: "rounded-t-full border-[10px] border-double border-[#b5702c]",
    kotakAngka: "border-y-2 border-[#b5702c] bg-[#0c1628]",
    kartu: "rounded-sm border-4 border-double border-[#b5702c] bg-[#fbf1dc] py-10 text-[#3a2016]",
    tombol,
    cerita: "garis",
    garis: "border-[#b5702c]",
    titik: "rotate-45 bg-[#b5702c]",
    galeri: "mosaik",
    foto: "border-2 border-[#b5702c]",
    input: "border border-[#b5702c] bg-white",
    ucapan: "border-l-4 border-[#b5702c] bg-white/70 px-4 py-3"
};

export default function Jawa() {
    return (
        <>
            <InvitationLayout title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`} cover={Cover} outerClass="bg-[#0c1628]" className="bg-[#132038] font-philosopher text-xl leading-relaxed" musicClass="rounded-full bg-[#b5702c] text-white" particles="emas">
                <Scene />
                <ThemeSections tema={tema} />
            </InvitationLayout>
        </>
    );
}
