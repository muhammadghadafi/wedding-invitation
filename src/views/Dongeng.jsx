import { motion } from "motion/react";
import InvitationLayout from "../components/InvitationLayout";
import { GuestCard, Layer, Parallax } from "../components/Scene";
import ThemeSections from "../components/ThemeSections";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "rounded-2xl bg-[#7a4fa3] px-7 py-3 font-bold text-white shadow-[0_5px_0_#54327a] transition-colors hover:bg-[#54327a]";
const bayangan = "drop-shadow-[0_6px_5px_#5a3a7a55]";
const rebah = { rotateX: -95, opacity: 0 };

function Menara({ x, y, lebar, tinggi, warna, atap }) {
    const puncak = -tinggi - lebar * 1.5;

    return (
        <>
            <g transform={`translate(${x} ${y})`}>
                <path d={`M0 0V${-tinggi}H${lebar}V0Z`} fill={warna} />
                <path d={`M-8 ${-tinggi}H${lebar + 8}L${lebar / 2} ${puncak}Z`} fill={atap} />
                <path d={`M${lebar / 2} ${puncak}v-24l22 8-22 8`} fill="#f58fa8" stroke="#7a4fa3" strokeWidth="2" />
                <path d={`M${lebar / 2 - 7} ${-tinggi + 48}v-16a7 7 0 0 1 14 0v16z`} fill="#ffe9a8" />
            </g>
        </>
    );
}

function Istana({ className = "" }) {
    return (
        <>
            <svg viewBox="0 0 420 400" className={className} role="img" aria-label="Ilustrasi istana kertas">
                <Menara x={176} y={300} lebar={68} tinggi={160} warna="#fff4fb" atap="#c9a4e6" />
                <Menara x={112} y={330} lebar={50} tinggi={150} warna="#f9e2f1" atap="#f58fa8" />
                <Menara x={258} y={330} lebar={50} tinggi={150} warna="#f9e2f1" atap="#f58fa8" />
                <Menara x={52} y={400} lebar={56} tinggi={170} warna="#fff4fb" atap="#a77fd0" />
                <Menara x={312} y={400} lebar={56} tinggi={170} warna="#fff4fb" atap="#a77fd0" />
                <path d="M100 400V276h18v-14h20v14h20v-14h20v14h22v-14h20v14h22v-14h20v14h20v-14h20v14h18V400Z" fill="#f3d3ea" />
                <path d="M172 400v-62a38 38 0 0 1 76 0v62z" fill="#7a4fa3" />
                <path d="M182 400v-60a28 28 0 0 1 56 0v60zM210 312v88" fill="#ffcf9e" stroke="#7a4fa3" strokeWidth="3" />
                {[130, 272].map((x) => <path key={x} d={`M${x} 356v-22a9 9 0 0 1 18 0v22z`} fill="#ffe9a8" />)}
            </svg>
        </>
    );
}

function AwanKertas() {
    return (
        <>
            <svg viewBox="0 0 200 90" className={`melayang w-full ${bayangan}`} aria-hidden="true">
                <path d="M24 82a22 22 0 0 1 2-44 32 32 0 0 1 58-16 28 28 0 0 1 50 12 25 25 0 0 1 40 48z" fill="#fff" />
            </svg>
        </>
    );
}

function BalonUdara({ warna }) {
    return (
        <>
            <svg viewBox="0 0 120 190" className={`apung w-full ${bayangan}`} aria-hidden="true">
                <path d="M60 4C96 4 116 32 114 62C112 94 84 112 76 132H44C36 112 8 94 6 62C4 32 24 4 60 4Z" fill={warna[0]} />
                <path d="M60 4C82 24 84 92 68 132H52C36 92 38 24 60 4Z" fill={warna[1]} />
                <path d="M46 134L50 158M74 134L70 158" stroke="#7a4fa3" strokeWidth="2" />
                <path d="M44 158H76L72 184H48Z" fill="#b5764a" />
                <path d="M60 84C42 72 46 56 60 64C74 56 78 72 60 84Z" fill="#fff" />
            </svg>
        </>
    );
}

function Bukit({ d, warna }) {
    return (
        <>
            <svg viewBox="0 0 400 160" className={`w-full overflow-visible ${bayangan}`} aria-hidden="true"><path d={d} fill={warna} /></svg>
        </>
    );
}

function Pohon({ warna }) {
    return (
        <>
            <svg viewBox="0 0 80 140" className={`ayun h-full origin-bottom ${bayangan}`} aria-hidden="true">
                <path d="M36 80h8v60h-8z" fill="#9a6a8a" />
                <path d="M40 4C66 4 76 34 70 62C66 88 52 96 40 96S14 88 10 62C4 34 14 4 40 4Z" fill={warna} />
                <path d="M40 30v62M40 56l14-12M40 68L26 56" stroke="#fff" strokeWidth="3" opacity=".6" fill="none" strokeLinecap="round" />
            </svg>
        </>
    );
}

// Cover: sampul buku yang dibuka ke kiri
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div className="fixed inset-0 z-30 mx-auto max-w-[480px] font-quicksand text-white perspective-[1400px]" exit={{ opacity: 0 }} transition={{ duration: 0.3, delay: 1.4 }}>
                <motion.div
                    className="relative h-full origin-left overflow-hidden bg-[#6a4296] shadow-[inset_26px_0_24px_-12px_#2f1550]"
                    exit={{ rotateY: -105 }}
                    transition={{ duration: 1.6, ease: [0.6, 0, 0.3, 1] }}
                >
                    <div className="absolute inset-y-5 right-5 left-10 rounded-2xl border-2 border-[#ffd9a0]" />
                    <div className="absolute inset-y-7 right-7 left-12 rounded-xl border border-dashed border-[#ffd9a0]/70" />
                    <div className="relative flex h-full flex-col items-center justify-center pr-12 pl-16 text-center">
                        <div className="w-[50%] overflow-hidden rounded-t-full border-4 border-[#ffd9a0] bg-[#ffd3dc] px-3 pt-8">
                            <Istana className="w-full" />
                        </div>
                        <p className="mt-5">Alkisah, dua hati bertemu</p>
                        <h1 className="mt-1 font-berkshire text-4xl text-[#ffd9a0]">{pria.panggilan} &amp; {wanita.panggilan}</h1>
                        <GuestCard
                            guestName={guestName}
                            handleOpen={handleOpen}
                            className="mt-5"
                            nameClass="text-2xl font-bold"
                            buttonClass="rounded-2xl bg-[#ffd9a0] px-7 py-3 font-bold text-[#4b2a70]"
                        />
                    </div>
                </motion.div>
            </motion.div>
        </>
    );
}

const pohon = [
    { posisi: "left-[2%] bottom-[19%] h-[17%]", warna: "#f7a1b0", delay: 2.1 },
    { posisi: "left-[17%] bottom-[16%] h-[13%]", warna: "#ffc59a", delay: 2.25 },
    { posisi: "right-[2%] bottom-[19%] h-[18%]", warna: "#c9a4e6", delay: 2.2 },
    { posisi: "right-[18%] bottom-[16%] h-[12%]", warna: "#f7a1b0", delay: 2.4 }
];
const awan = [
    { posisi: "left-[-6%] top-[3%] w-[38%]", delay: 1.6 },
    { posisi: "right-[-8%] top-[6%] w-[40%]", delay: 1.8 },
    { posisi: "right-[16%] top-[34%] w-[24%]", delay: 2 }
];

// Adegan pembuka: kertas berdiri satu per satu seperti buku pop-up
function Scene() {
    return (
        <>
            <section className="relative h-svh min-h-[680px] overflow-hidden bg-linear-to-b from-[#b9dcf2] via-[#ffe0e4] to-[#ffd1b8] text-center text-[#4b2a70] perspective-[900px]">
                {/* Pelangi */}
                <Parallax depth={200} className="absolute inset-x-0 top-[38%]">
                    <svg viewBox="0 0 400 210" className="w-full" fill="none" strokeWidth="15" aria-hidden="true">
                        {["#f7a1b0", "#ffc59a", "#ffe9a8", "#bfe3c4", "#c9b3ea"].map((warna, index) => (
                            <motion.path
                                key={warna}
                                d={`M${24 + index * 15} 210A${176 - index * 15} ${176 - index * 15} 0 0 1 ${376 - index * 15} 210`}
                                stroke={warna}
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{ duration: 1.6, delay: 2.4 + index * 0.12, ease: "easeInOut" }}
                            />
                        ))}
                    </svg>
                </Parallax>

                <Layer from={rebah} delay={0.9} className="absolute inset-x-[-10%] bottom-[17%] origin-bottom">
                    <Bukit warna="#c5b4e6" d="M0 160V90C60 20 120 30 170 74C220 10 310 14 400 84V320H0Z" />
                </Layer>
                <Layer from={rebah} delay={1.4} duration={2} className="absolute inset-x-[10%] bottom-[19%] origin-bottom">
                    <Istana className={`w-full ${bayangan}`} />
                </Layer>
                <Layer from={rebah} delay={1.8} className="absolute inset-x-[-8%] bottom-[8%] origin-bottom">
                    <Bukit warna="#a9d8b8" d="M0 160V70C70 30 140 40 200 84C260 40 330 34 400 66V320H0Z" />
                </Layer>
                {pohon.map((item) => (
                    <Layer key={item.posisi} from={rebah} delay={item.delay} className={`absolute origin-bottom ${item.posisi}`}><Pohon warna={item.warna} /></Layer>
                ))}
                <Layer from={rebah} delay={2.5} className="absolute inset-x-[-8%] -bottom-[4%] origin-bottom">
                    <Bukit warna="#6fb894" d="M0 160V84C90 40 170 60 230 76C300 92 350 70 400 50V320H0Z" />
                </Layer>

                {awan.map((item) => (
                    <Layer key={item.posisi} from={{ y: -320 }} delay={item.delay} className={`absolute ${item.posisi}`}><AwanKertas /></Layer>
                ))}
                <Layer from={{ y: 520 }} delay={2.6} duration={3.4} className="absolute top-[35%] left-[4%] w-[19%]"><BalonUdara warna={["#f58fa8", "#ffd9a0"]} /></Layer>
                <Layer from={{ y: 520 }} delay={3} duration={3.6} className="absolute top-[42%] right-[5%] w-[13%]"><BalonUdara warna={["#a77fd0", "#f9e2f1"]} /></Layer>

                <Layer from={{ scale: 0, opacity: 0 }} delay={3.3} duration={1.2} className="absolute inset-x-0 top-[14%]">
                    <p className="text-lg font-bold">Alkisah, kami akan menikah</p>
                    <h2 className="mt-1 font-berkshire text-[3.2rem] leading-tight text-[#6a4296] [text-shadow:0_3px_0_#fff]">{pria.panggilan} &amp; {wanita.panggilan}</h2>
                    <p className="text-xl font-bold">{undangan.tanggal}</p>
                </Layer>
            </section>
        </>
    );
}

const tema = {
    terang: { kotak: "bg-[#fff5f3] text-[#4b2a70]", tepi: "text-[#fff5f3]" },
    gelap: { kotak: "bg-[#e3d5f5] text-[#4b2a70]", tepi: "text-[#e3d5f5]" },
    // Tepi bergelombang seperti renda kertas
    Tepi: ({ className }) => (
        <svg viewBox="0 0 400 22" preserveAspectRatio="none" className={`h-6 w-full ${className}`} aria-hidden="true">
            <path d={`M0 22${Array.from({ length: 10 }, (_, i) => `C${i * 40} -4 ${i * 40 + 40} -4 ${i * 40 + 40} 22`).join("")}Z`} fill="currentColor" />
        </svg>
    ),
    Lambang: ({ children }) => (
        <div className="relative mx-auto grid size-32 place-items-center">
            <svg viewBox="0 0 120 110" className={`napas absolute inset-0 size-full ${bayangan}`} aria-hidden="true">
                <path d="M60 106C-30 50 8-14 60 24C112-14 150 50 60 106Z" fill="#d9587a" />
            </svg>
            <span className="relative font-berkshire text-4xl text-white">{children}</span>
        </div>
    ),
    gosok: ["#a77fd0", "#ffffff"],
    judul: "font-berkshire text-[#6a4296]",
    nama: "font-berkshire text-[#b93f63]",
    bingkai: "rounded-t-full rounded-b-[3rem] border-8 border-white shadow-[0_10px_24px_#5a3a7a44]",
    kotakAngka: "rounded-2xl bg-white shadow-[0_5px_0_#c5b4e6]",
    kartu: "rounded-3xl bg-white py-9 shadow-[0_8px_0_#c5b4e6]",
    tombol,
    cerita: "kartu",
    kartuCerita: "rounded-3xl bg-white shadow-[0_8px_0_#f7c9cf]",
    galeri: "polaroid",
    input: "rounded-2xl border-2 border-[#a77fd0] bg-white",
    ucapan: "rounded-2xl bg-white px-5 py-4 shadow-[0_4px_0_#f7c9cf]"
};

export default function Dongeng() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-[#c5b4e6]"
                className="bg-[#fff5f3] font-quicksand text-lg leading-relaxed"
                musicClass="rounded-full bg-[#7a4fa3] text-white"
                particles="hati"
            >
                <Scene />
                <ThemeSections tema={tema} />
            </InvitationLayout>
        </>
    );
}
