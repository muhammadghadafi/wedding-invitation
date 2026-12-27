import { motion } from "motion/react";
import InvitationLayout from "../components/InvitationLayout";
import { GuestCard, Layer, Parallax } from "../components/Scene";
import ThemeSections from "../components/ThemeSections";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "rounded-full bg-[#e2543a] px-7 py-3 font-bold text-white transition-colors hover:bg-[#0c5a66]";

// Ombak yang berjalan ke samping tanpa putus
function Ombak({ warna, className = "", durasi = 7 }) {
    const garis = Array.from({ length: 8 }, (_, i) => `C${i * 200 + 50} -6 ${i * 200 + 80} -6 ${i * 200 + 100} 14C${i * 200 + 120} 34 ${i * 200 + 150} 34 ${i * 200 + 200} 14`).join("");

    return (
        <>
            <div className={`overflow-hidden ${className}`} aria-hidden="true">
                <svg viewBox="0 0 1600 300" className="ombak h-[300px] w-[1600px] max-w-none" style={{ animationDuration: `${durasi}s` }}>
                    <path d={`M0 14${garis}V300H0Z`} fill={warna} />
                    <path d={`M0 14${garis}`} fill="none" stroke="#fff6e0" strokeWidth="4" opacity=".75" />
                </svg>
            </div>
        </>
    );
}

function Matahari({ className = "" }) {
    return (
        <>
            <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true">
                <g className="putar" style={{ transformBox: "view-box", transformOrigin: "0 0" }}>
                    {Array.from({ length: 20 }, (_, i) => <path key={i} transform={`rotate(${i * 18})`} d="M-9-112L0-196L9-112Z" fill="#f4a63a" />)}
                </g>
                <circle r="102" fill="#e2543a" />
                <circle r="84" fill="#ee7547" />
            </svg>
        </>
    );
}

// Kapal pinisi
function Pinisi({ className = "" }) {
    return (
        <>
            <svg viewBox="0 0 320 260" className={className} role="img" aria-label="Ilustrasi kapal pinisi">
                <path d="M110 200V22M196 200V38M40 196L-4 176" stroke="#5b2a1c" strokeWidth="6" strokeLinecap="round" transform="translate(8 0)" />
                <g fill="#fff6e0" stroke="#e2543a" strokeWidth="3" strokeLinejoin="round">
                    <path d="M112 30C66 86 40 140 22 180C56 172 88 174 112 182Z" />
                    <path d="M124 48C166 80 178 130 176 184C158 176 140 176 124 182Z" />
                    <path d="M210 60C262 92 282 140 284 186C256 176 230 176 210 184Z" />
                </g>
                <path d="M118 22l34-10-34-8zM204 38l30-9-30-8z" fill="#e2543a" />
                <path d="M14 194C80 212 220 212 312 184C300 222 280 246 250 252H74C44 246 26 224 14 194Z" fill="#7a3522" />
                <path d="M20 206C90 224 226 222 305 198" stroke="#f4a63a" strokeWidth="5" fill="none" />
            </svg>
        </>
    );
}

function DaunPalem({ className = "" }) {
    return (
        <>
            <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
                {Array.from({ length: 13 }, (_, i) => {
                    const t = i / 12;

                    return (
                        <g key={i} transform={`translate(${t * 215} ${t * 215 - 34 * Math.sin(t * Math.PI)})`}>
                            <path d="M0 0C30-26 72-30 104-18C70-8 34 4 0 0Z" fill={i % 2 ? "#0c6a5c" : "#128272"} transform={`rotate(${-8 + t * 22}) scale(${1.1 - t * 0.5})`} />
                            <path d="M0 0C30-26 72-30 104-18C70-8 34 4 0 0Z" fill={i % 2 ? "#128272" : "#0c6a5c"} transform={`rotate(${104 - t * 22}) scale(${1.1 - t * 0.5} ${-1.1 + t * 0.5})`} />
                        </g>
                    );
                })}
            </svg>
        </>
    );
}

// Cover: gelombang air surut ke bawah
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden font-outfit text-[#fff6e0]" exit={{ y: "110%" }} transition={{ duration: 1.5, ease: [0.7, 0, 0.3, 1] }}>
                <div className="absolute inset-0 bg-[#fbdfa6]" />
                <Matahari className="absolute inset-x-0 top-[4%] mx-auto h-[42%]" />
                <Ombak warna="#2a9c9c" durasi={9} className="absolute inset-x-0 top-[34%] h-[70%]" />
                <Pinisi className="apung absolute inset-x-0 top-[22%] mx-auto h-[22%]" />
                <div className="absolute inset-x-0 top-[41%] bottom-0"><Ombak warna="#0c5a66" durasi={6} className="h-full" /><div className="absolute inset-x-0 top-40 bottom-0 bg-[#0c5a66]" /></div>
                <div className="relative flex h-full items-end justify-center px-8 pb-[8%] text-center">
                    <GuestCard guestName={guestName} handleOpen={handleOpen} className="text-lg" nameClass="text-2xl font-bold" buttonClass={tombol}>
                        <h1 className="mb-5 font-caprasimo text-4xl whitespace-nowrap text-[#fbdfa6]">{pria.panggilan} &amp; {wanita.panggilan}</h1>
                    </GuestCard>
                </div>
            </motion.div>
        </>
    );
}

// Adegan pembuka: matahari terbit, kapal berlayar masuk
function Scene() {
    return (
        <>
            <section className="relative h-svh min-h-[660px] overflow-hidden bg-linear-to-b from-[#8fd0c9] via-[#fbdfa6] via-45% to-[#f7b878] to-70% text-center text-[#0c4a55]">
                <Parallax depth={230} className="absolute inset-x-0 top-[30%]">
                    <Layer from={{ y: 360 }} delay={0.5} duration={2.4}><Matahari className="mx-auto h-[40svh]" /></Layer>
                </Parallax>

                {/* Pulau */}
                <Layer from={{ x: 260 }} delay={1.2} className="absolute -right-[14%] bottom-[33%] w-[62%]">
                    <svg viewBox="0 0 300 120" className="w-full" aria-hidden="true"><path d="M0 120C40 66 70 74 96 44C124 10 160 6 186 46C214 66 260 70 300 120Z" fill="#1b7a78" /><path d="M96 44C124 10 160 6 186 46C168 40 160 58 142 44C126 58 112 40 96 44Z" fill="#fff6e0" opacity=".6" /></svg>
                </Layer>

                {/* Burung camar */}
                <Layer from={{ x: -260 }} delay={2.6} duration={3} className="absolute top-[42%] left-[3%]">
                    <svg viewBox="0 0 120 60" className="apung w-28" fill="none" stroke="#0c4a55" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 24Q18 8 28 22Q38 8 50 24M62 46Q71 34 79 44Q87 34 96 46M80 14Q87 5 93 13Q99 5 106 14" /></svg>
                </Layer>

                <Layer from={{ y: 300 }} delay={0.9} className="absolute inset-x-0 bottom-0 h-[37%]"><Ombak warna="#3fb0a8" durasi={10} className="h-full" /></Layer>
                <Layer from={{ x: -420 }} delay={1.9} duration={3} className="absolute bottom-[25%] left-[12%] w-[62%]"><Pinisi className="apung w-full" /></Layer>
                <Layer from={{ y: 300 }} delay={1.2} className="absolute inset-x-0 bottom-0 h-[27%]"><Ombak warna="#1f8d92" durasi={7} className="h-full" /></Layer>
                <Layer from={{ y: 300 }} delay={1.5} className="absolute inset-x-0 bottom-0 h-[16%]"><Ombak warna="#0c5a66" durasi={5} className="h-full" /></Layer>

                {/* Daun di sudut */}
                <Layer from={{ x: -260, y: -200 }} delay={2.2} className="absolute -top-[5%] -left-[20%] w-[50%]"><DaunPalem className="ayun w-full origin-top-left" /></Layer>
                <Layer from={{ x: 260, y: -200 }} delay={2.4} className="absolute -top-[5%] -right-[20%] w-[50%]"><div className="-scale-x-100"><DaunPalem className="ayun w-full origin-top-left" /></div></Layer>

                <Layer from={{ scale: 0.6, opacity: 0 }} delay={3.2} className="absolute inset-x-0 top-[13%]">
                    <p className="text-lg font-bold">Kami akan menikah</p>
                    <h2 className="font-caprasimo text-6xl leading-[0.95] text-[#c8402a] [text-shadow:0_3px_0_#fff6e0]">{pria.panggilan}<br />&amp; {wanita.panggilan}</h2>
                    <p className="mt-3 text-xl font-bold">{undangan.tanggal}</p>
                </Layer>
            </section>
        </>
    );
}

const tema = {
    terang: { kotak: "bg-[#fff6e0] text-[#0c4a55]", tepi: "text-[#fff6e0]" },
    gelap: { kotak: "bg-[#0c5a66] text-[#fff6e0]", tepi: "text-[#0c5a66]" },
    Tepi: ({ className }) => <svg viewBox="0 0 400 30" preserveAspectRatio="none" className={`h-8 w-full ${className}`} aria-hidden="true"><path d="M0 30V14C34 0 66 0 100 14C134 28 166 28 200 14C234 0 266 0 300 14C334 28 366 28 400 14V30Z" fill="currentColor" /></svg>,
    Lambang: ({ children }) => <div className="relative mx-auto grid size-36 place-items-center"><Matahari className="absolute inset-0 size-full" /><span className="relative font-caprasimo text-4xl text-[#fff6e0]">{children}</span></div>,
    gosok: ["#f4a63a", "#0c4a55"],
    judul: "font-caprasimo text-[#ee7547]",
    nama: "font-caprasimo text-[#c8402a]",
    bingkai: "rounded-[2.5rem] border-8 border-[#f4a63a]",
    kotakAngka: "rounded-2xl bg-[#08444e]",
    kartu: "rounded-[2rem] bg-[#fbdfa6] py-9 text-[#0c4a55]",
    tombol,
    cerita: "kartu",
    kartuCerita: "rounded-[2rem] bg-[#fbdfa6]",
    galeri: "polaroid",
    foto: "rounded-3xl",
    input: "rounded-2xl border-2 border-[#1f8d92] bg-white",
    ucapan: "rounded-2xl bg-[#fbdfa6]/60 px-5 py-4"
};

export default function Pantai() {
    return (
        <>
            <InvitationLayout title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`} cover={Cover} outerClass="bg-[#8fd0c9]" className="bg-[#fff6e0] font-outfit text-lg leading-relaxed" musicClass="rounded-full bg-[#e2543a] text-white">
                <Scene />
                <ThemeSections tema={tema} />
            </InvitationLayout>
        </>
    );
}
