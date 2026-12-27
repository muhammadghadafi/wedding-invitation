import { motion } from "motion/react";
import InvitationLayout from "../components/InvitationLayout";
import { GuestCard, Layer, Parallax } from "../components/Scene";
import ThemeSections from "../components/ThemeSections";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "rounded-full border border-[#f6dfa8] bg-[#f6dfa8] px-7 py-3 font-bold text-[#151a42] transition-colors hover:bg-white";
const rasi = [[150, 96], [118, 58], [74, 48], [40, 82], [48, 132], [92, 182], [150, 232], [206, 184], [252, 134], [262, 80], [226, 46], [182, 60]];

function Bulan({ className = "" }) {
    return (
        <>
            <div className={`relative rounded-full bg-[radial-gradient(circle_at_36%_32%,#fffbe9,#f8e6b6_55%,#d9b978)] shadow-[0_0_90px_24px_#f6dfa877] ${className}`}>
                {["left-[22%] top-[26%] size-[17%]", "left-[58%] top-[18%] size-[11%]", "left-[50%] top-[52%] size-[23%]", "left-[24%] top-[64%] size-[12%]"].map((kawah) => (
                    <span key={kawah} className={`absolute rounded-full bg-[#cfae6c]/40 shadow-[inset_3px_3px_5px_#a8874a66] ${kawah}`} />
                ))}
            </div>
        </>
    );
}

function Awan({ className = "", warna }) {
    return (
        <>
            <svg viewBox="0 0 600 160" className={`overflow-visible ${className}`} aria-hidden="true">
                <path d="M0 160C-6 110 50 92 88 108C96 56 172 40 206 82C236 26 330 24 352 84C392 54 452 70 462 112C510 92 580 106 600 160V420H0Z" fill={warna} />
            </svg>
        </>
    );
}

// Cover: langit menutup menjadi lingkaran bulan
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden bg-linear-to-b from-[#080c26] to-[#2c2a66] font-jost text-[#f4efff]"
                initial={{ clipPath: "circle(120% at 50% 30%)" }}
                exit={{ clipPath: "circle(0% at 50% 30%)" }}
                transition={{ duration: 1.5, ease: [0.7, 0, 0.2, 1] }}
            >
                <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
                    <div className="apung relative grid size-64 shrink-0 place-items-center">
                        <Bulan className="absolute! inset-0" />
                        <h1 className="relative font-italiana text-5xl leading-[0.95] text-[#151a42]">{pria.panggilan}<br />&amp;<br />{wanita.panggilan}</h1>
                    </div>
                    <GuestCard guestName={guestName} handleOpen={handleOpen} className="mt-14 text-lg" nameClass="font-italiana text-3xl" buttonClass={tombol} />
                </div>
            </motion.div>
        </>
    );
}

// Adegan pembuka: bulan terbit dan rasi bintang membentuk hati
function Scene() {
    return (
        <>
            <section className="relative h-svh min-h-[660px] overflow-hidden bg-linear-to-b from-[#070a22] via-[#23245a] via-55% to-[#9a6a94] text-center text-white">
                {[["8%", "0s"], ["24%", "3.2s"], ["2%", "5.1s"]].map(([atas, jeda]) => (
                    <span key={jeda} className="bintang-jatuh absolute -right-10 h-0.5 w-28 origin-left -rotate-[31deg] bg-linear-to-r from-white to-transparent opacity-0" style={{ top: atas, animationDelay: jeda }} />
                ))}

                <Parallax depth={240} className="absolute inset-x-0 top-[9%]">
                    <svg viewBox="0 0 300 270" className="mx-auto h-[34svh]" aria-hidden="true">
                        <motion.path
                            d={`M${rasi.map((titik) => titik.join(" ")).join("L")}Z`}
                            fill="none"
                            stroke="#f6dfa8"
                            strokeWidth="1.2"
                            initial={{ pathLength: 0, opacity: 0.7 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 3.2, delay: 1.3, ease: "easeInOut" }}
                        />
                        {rasi.map(([x, y], index) => (
                            <motion.path
                                key={index}
                                d={`M${x} ${y - 9}L${x + 2} ${y - 2}L${x + 9} ${y}L${x + 2} ${y + 2}L${x} ${y + 9}L${x - 2} ${y + 2}L${x - 9} ${y}L${x - 2} ${y - 2}Z`}
                                fill="#fff7dd"
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1.8, 1] }}
                                transition={{ duration: 0.7, delay: 1.3 + index * 0.25 }}
                            />
                        ))}
                    </svg>
                </Parallax>

                <Layer from={{ opacity: 0, y: 30 }} delay={4} className="absolute inset-x-0 top-[45%] z-1">
                    <h2 className="font-italiana text-6xl leading-none">{pria.panggilan} &amp; {wanita.panggilan}</h2>
                    <p className="mt-3 text-xl">{undangan.tanggal}</p>
                </Layer>

                <Parallax depth={170} className="absolute inset-x-0 bottom-[5%]">
                    <Layer from={{ y: 380 }} delay={0.7} duration={2.6}><Bulan className="mx-auto size-[30svh]" /></Layer>
                </Parallax>

                {[
                    { gaya: "-left-[30%] bottom-[12%] w-[110%]", warna: "#7d5c96cc", dari: -300 },
                    { gaya: "-right-[35%] bottom-[7%] w-[120%]", warna: "#57458ad9", dari: 300 },
                    { gaya: "-left-[20%] -bottom-[1%] w-[140%]", warna: "#332f70", dari: -300 }
                ].map((awan, index) => (
                    <Layer key={index} from={{ x: awan.dari, opacity: 0 }} delay={1.4 + index * 0.4} duration={2.2} className={`absolute ${awan.gaya}`}>
                        <div className="melayang" style={{ animationDelay: `${-index * 3}s` }}><Awan warna={awan.warna} className="w-full" /></div>
                    </Layer>
                ))}

                {/* Bukit dan pohon */}
                <Layer from={{ y: 220 }} delay={2.2} className="absolute inset-x-0 -bottom-1">
                    <svg viewBox="0 0 400 150" className="w-full overflow-visible" aria-hidden="true">
                        <path d="M0 100C80 60 150 66 220 94C280 116 340 104 400 78V150H0Z" fill="#0d1133" />
                        <path d="M92 76C96 56 92 44 94 26" stroke="#0d1133" strokeWidth="6" />
                        <path d="M94 -2c20-6 38 10 30 26 10 16-12 28-28 20-18 8-38-6-28-22-8-18 10-32 26-24z" fill="#0d1133" />
                        <path d="M118 40v30M108 70h20" stroke="#f6dfa8" strokeWidth="1" />
                        <circle cx="118" cy="46" r="4" fill="#f6dfa8" />
                    </svg>
                </Layer>
            </section>
        </>
    );
}

const tema = {
    terang: { kotak: "bg-[#1a1d4d] text-[#eceaff]", tepi: "text-[#1a1d4d]" },
    gelap: { kotak: "bg-[#0d1133] text-[#eceaff]", tepi: "text-[#0d1133]" },
    // Tepi berbentuk awan
    Tepi: ({ className }) => <svg viewBox="0 0 600 60" preserveAspectRatio="none" className={`h-10 w-full ${className}`} aria-hidden="true"><path d="M0 60C0 24 60 14 92 34C110 2 184 2 204 30C236 4 306 8 322 36C356 10 420 12 440 38C480 14 580 18 600 60Z" fill="currentColor" /></svg>,
    Lambang: ({ children }) => <div className="relative mx-auto grid size-28 place-items-center"><Bulan className="absolute! inset-0" /><span className="relative font-italiana text-5xl text-[#151a42]">{children}</span></div>,
    gosok: ["#f6dfa8", "#151a42"],
    judul: "font-italiana text-[#f6dfa8]",
    nama: "font-italiana text-[#f6dfa8]",
    bingkai: "rounded-full border border-[#f6dfa8] shadow-[0_0_50px_#f6dfa855]",
    kotakAngka: "rounded-2xl bg-white/8",
    kartu: "rounded-[2rem] border border-white/20 bg-white/8 py-10",
    tombol,
    cerita: "garis",
    garis: "border-[#f6dfa8]/50 border-dotted",
    titik: "rounded-full bg-[#f6dfa8] shadow-[0_0_16px_4px_#f6dfa8aa]",
    galeri: "geser",
    foto: "rounded-[2rem]",
    input: "rounded-2xl border border-white/35 bg-[#0d1133] text-white",
    ucapan: "rounded-2xl bg-white/8 px-5 py-4"
};

export default function Bintang() {
    return (
        <>
            <InvitationLayout title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`} cover={Cover} outerClass="bg-[#05071a]" className="bg-[#0d1133] font-jost text-lg leading-relaxed" musicClass="rounded-full bg-[#f6dfa8] text-[#151a42]" particles="bintang">
                <Scene />
                <ThemeSections tema={tema} />
            </InvitationLayout>
        </>
    );
}
