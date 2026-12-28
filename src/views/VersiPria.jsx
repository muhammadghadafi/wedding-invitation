import { easeIn, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useId, useRef } from "react";
import { useSearchParams } from "react-router";
import kelapaAsli from "../assets/adat/kelapa.webp";
import kelapaHijau from "../assets/pria/kelapa-hijau.webp";
import rumahAsli from "../assets/adat/rumah.webp";
import rumahHijau from "../assets/pria/rumah-hijau.webp";
import bungaAsli from "../assets/pria/bunga.webp";
import bungaHijau from "../assets/pria/bunga-hijau.webp";
import gunungAsli from "../assets/pria/gunung.webp";
import gunungHijau from "../assets/pria/gunung-hijau.webp";
import fotoSelingan from "../assets/pasangan/berdua-1.webp";
import lagu from "../assets/musik/contoh.wav";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import DesktopPanel from "../components/DesktopPanel";
import Envelope from "../components/Envelope";
import InvitationLayout from "../components/InvitationLayout";
import PhotoStack from "../components/PhotoStack";
import Reveal from "../components/Reveal";
import RsvpForm from "../components/RsvpForm";
import { GuestCard, ImageRow, Layer } from "../components/Scene";
import Butterfly from "../components/Butterfly";
import { Medallion, SongketBand, SongketField, SongketLengkung } from "../components/Songket";
import WishForm from "../components/WishForm";
import { shared, versiB } from "../constants/pesanan";
import sheetUrl from "../constants/sheetUrl";
import { getCalendarUrl } from "../helpers/calendar";

const { pria, wanita } = shared;
// Undangan dari pihak mempelai pria: nama pria disebut lebih dulu
const pasangan = `${pria.panggilan} & ${wanita.panggilan}`;
const acaraUtama = versiB.acara[0];
const tombol = "inline-block cursor-pointer bg-songket px-7 py-3 font-bold text-tanah transition-colors hover:bg-krem";
const judul = "text-center font-cinzel text-3xl leading-tight font-bold";

// Bagian yang ada di menu panel laptop
const menu = [
    { id: "mempelai", nama: "Mempelai" },
    { id: "acara", nama: "Acara" },
    { id: "galeri", nama: "Galeri" },
    { id: "kehadiran", nama: "Kehadiran" },
    { id: "kado", nama: "Kado" },
    { id: "ucapan", nama: "Ucapan" }
];

// Tema hijau (Garden Green) dipakai kalau link berisi ?tema=hijau
const hijau = new URLSearchParams(window.location.search).get("tema") === "hijau";
const kelapa = hijau ? kelapaHijau : kelapaAsli;
const rumah = hijau ? rumahHijau : rumahAsli;
const bunga = hijau ? bungaHijau : bungaAsli;
const gunung = hijau ? gunungHijau : gunungAsli;

// Isi dan gaya kartu tamu yang muncul setelah konfirmasi hadir
const kartu = {
    pasangan,
    judulAcara: acaraUtama.nama,
    acara: acaraUtama,
    gaya: {
        latar: hijau ? "#172119" : "#2a0f0f",
        teks: "#f5e9d3",
        aksen: "#f3d77c",
        garis: "#d4af37",
        judul: { font: "'Cinzel Decorative'", style: "700" },
        isi: "Lora",
        hiasan: [
            { src: rumah, x: 540, y: 168, lebar: 300, tinggi: 190 },
            { src: bunga, x: 270, y: 1330, lebar: 590, tinggi: 260 },
            { src: bunga, x: 810, y: 1330, lebar: 590, tinggi: 260, cermin: true }
        ]
    }
};

// Angka acak yang selalu sama, supaya letak bintang tidak berubah-ubah
function getAcak(angka) {
    const nilai = Math.sin(angka * 12.9898) * 43758.5453;

    return nilai - Math.floor(nilai);
}

const bintang = Array.from({ length: 100 }, (_, index) => ({
    x: getAcak(index + 1) * 100,
    y: getAcak(index + 200) * 60,
    r: 0.5 + getAcak(index + 400) * 1.2
}));

// Letak enam jendela di gambar rumah.webp (960 x 610)
const jendela = [178, 262, 346, 566, 650, 734];

// Bentuk kubah untuk bingkai foto (dipasang di cover dan di isi undangan)
function KubahClip() {
    return (
        <>
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <clipPath id="kubah" clipPathUnits="objectBoundingBox">
                    <path d="M0 1V.4C0 .26 .1 .2 .22 .16C.36 .12 .46 .08 .5 0C.54 .08 .64 .12 .78 .16C.9 .2 1 .26 1 .4V1Z" />
                </clipPath>
            </svg>
        </>
    );
}

// Langit malam penuh bintang, dua kelompok berkelip bergantian
function LangitMalam() {
    return (
        <>
            <div className="absolute inset-0 bg-linear-to-b from-[#05060f] via-[#150f24] via-45% to-minang to-85%" />
            {[0, 1].map((kelompok) => (
                <svg key={kelompok} aria-hidden="true" className="kedip absolute inset-0 size-full" style={{ animationDelay: `${kelompok * -2.6}s` }} fill="#ffeec9">
                    {bintang.filter((_, index) => index % 2 === kelompok).map((item) => <circle key={item.x} cx={`${item.x}%`} cy={`${item.y}%`} r={item.r} />)}
                </svg>
            ))}
        </>
    );
}

// Rumah gadang. malam: 0 = senja, 1 = dinding gelap dan semua jendela menyala
function RumahGadang({ malam, children }) {
    const id = useId();
    const gelap = useTransform(malam, [0, 1], [0, 0.55]);

    return (
        <>
            <div className="relative">
                <img src={rumah} alt="Ilustrasi rumah gadang" className="w-full" />
                <motion.div aria-hidden="true" className="absolute inset-0 bg-[#0b0610]" style={{ opacity: gelap, mask: `url(${rumah}) center / contain no-repeat` }} />
                <motion.svg viewBox="0 0 960 610" aria-hidden="true" className="absolute inset-0 size-full overflow-visible" style={{ opacity: malam }}>
                    <radialGradient id={id}>
                        <stop offset="0" stopColor="#ffc65a" stopOpacity=".75" />
                        <stop offset="1" stopColor="#ffc65a" stopOpacity="0" />
                    </radialGradient>
                    {jendela.map((x) => (
                        <g key={x}>
                            <circle cx={x + 25} cy="435" r="78" fill={`url(#${id})`} />
                            <path d={`M${x} 402h23v20h-23zM${x + 27} 402h23v20h-23zM${x} 426h23v42h-23zM${x + 27} 426h23v42h-23z`} fill="#ffedb8" />
                        </g>
                    ))}
                    <path d="M446 400h32v105h-32zM482 400h32v105h-32z" fill="#ffedb8" />
                </motion.svg>
                {children}
            </div>
        </>
    );
}

// Cahaya emas dan merah yang bergeser pelan di belakang bagian gelap
function Cahaya() {
    return (
        <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="cat-air absolute -top-1/4 -left-1/2 size-[130%] rounded-full opacity-40" style={{ background: "radial-gradient(closest-side, #d4af37, transparent)" }} />
                <div className="cat-air absolute -right-1/2 -bottom-1/4 size-[130%] rounded-full opacity-50" style={{ background: "radial-gradient(closest-side, var(--merah, #b3261e), transparent)", animationDelay: "-8s" }} />
            </div>
        </>
    );
}

// Garis emas dengan belah ketupat di tengah, dipakai di bawah judul
function Ornamen({ className = "text-songket" }) {
    return (
        <>
            <svg viewBox="0 0 200 20" className={`mx-auto mt-3 w-44 ${className}`} aria-hidden="true">
                <path d="M0 10h78M122 10h78" stroke="currentColor" strokeWidth="1" />
                <path d="M100 1l9 9-9 9-9-9z" fill="currentColor" />
                <path d="M84 10l5-5 5 5-5 5zM106 10l5-5 5 5-5 5z" fill="none" stroke="currentColor" />
            </svg>
        </>
    );
}

// Bunga di sudut kiri atas dan kanan bawah supaya latar tidak polos
function TepiBunga() {
    return (
        <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <img src={bunga} alt="" className="absolute -top-6 -left-[22%] w-[78%] max-w-none rotate-180" />
                <img src={bunga} alt="" className="absolute -right-[22%] -bottom-6 w-[78%] max-w-none" />
            </div>
        </>
    );
}

// Kupu-kupu emas yang terbang
function KupuKupu() {
    return (
        <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <Butterfly color="#f3d77c" edge="#a97a1c" size={46} x={["10%", "72%", "58%"]} y={["58%", "12%", "50%"]} delay={1} />
                <Butterfly color="#f5e9d3" edge="#c9a66b" size={34} x={["80%", "18%", "8%"]} y={["46%", "8%", "34%"]} duration={12} delay={1.6} />
            </div>
        </>
    );
}

// Siluet rumah gadang berwarna emas
function SiluetRumah({ className = "" }) {
    return (
        <>
            <div
                aria-hidden="true"
                className={`aspect-[5/3] bg-linear-to-b from-[#f3d77c] to-[#a97a1c] ${className}`}
                style={{ mask: `url(${rumah}) center / contain no-repeat` }}
            />
        </>
    );
}

// Ukiran gerbang. Digambar utuh di kedua daun pintu, tiap daun hanya memperlihatkan separuhnya
function UkiranGerbang() {
    return (
        <>
            <div className="absolute inset-0 bg-radial from-minang to-tanah to-75%" />
            <SongketField className="text-songket/15" />
            <SongketLengkung className="absolute inset-x-0 top-0 text-songket" />
            <SongketLengkung className="absolute inset-x-0 bottom-0 text-songket" flip />
            {/* Medali besar di tiap daun pintu, hanya muat di layar lebar */}
            <Medallion className="absolute! top-1/2 left-[17%] hidden size-[46svh] -translate-1/2 opacity-30 lg:grid" />
            <Medallion className="absolute! top-1/2 left-[83%] hidden size-[46svh] -translate-1/2 opacity-30 lg:grid" />
            {/* Medali tengah: berputar seperti kunci, lalu terbelah bersama pintunya */}
            <motion.div
                className="absolute top-[47%] left-1/2 size-[min(62vw,31svh)] -translate-1/2 [@media(max-height:560px)]:hidden"
                exit={{ rotate: 135 }}
                transition={{ duration: 0.8, ease: [0.6, 0, 0.2, 1] }}
            >
                <Medallion className="size-full">
                    <span className="font-cinzel text-[min(11vw,5.5svh)] font-bold text-[#f3d77c]">{pria.panggilan[0]}&amp;{wanita.panggilan[0]}</span>
                </Medallion>
            </motion.div>
        </>
    );
}

// Cover: gerbang berukir yang terbuka ke dalam
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 overflow-x-hidden overflow-y-auto [scrollbar-width:none] font-lora text-krem"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 2 }}
            >
                <div className="fixed inset-0 overflow-hidden perspective-[1400px]">
                    {["left", "right"].map((side) => (
                        <motion.div
                            key={side}
                            className={`absolute inset-y-0 w-1/2 overflow-hidden border-songket shadow-[0_0_80px_#000] ${side === "left" ? "left-0 origin-left border-r-2" : "right-0 origin-right border-l-2"}`}
                            exit={{ rotateY: side === "left" ? 82 : -82, x: side === "left" ? "-45%" : "45%" }}
                            transition={{ duration: 1.6, delay: 0.65, ease: [0.6, 0, 0.2, 1] }}
                        >
                            <div className={`absolute inset-y-0 w-[200%] ${side === "left" ? "left-0" : "right-0"}`}><UkiranGerbang /></div>
                            {/* Bingkai tiap daun pintu */}
                            <div className="absolute inset-x-2 inset-y-[4.75rem] border border-songket/60 lg:inset-x-5" />
                            <div className="absolute inset-x-3.5 inset-y-[5.125rem] border border-songket/30 lg:inset-x-7" />
                        </motion.div>
                    ))}
                    {/* Cahaya yang keluar dari celah gerbang */}
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 w-40 -translate-x-1/2 bg-[radial-gradient(closest-side,#fff1c4,#ffc65a88_45%,transparent)]"
                        initial={{ scaleX: 0, opacity: 0 }}
                        exit={{ scaleX: [0, 0.4, 7], opacity: [0, 1, 0] }}
                        transition={{ duration: 1.7, delay: 0.45, times: [0, 0.3, 1], ease: "easeInOut" }}
                    />
                </div>

                <motion.div
                    className="relative flex min-h-full flex-col items-center justify-between gap-8 px-7 pt-[max(5.5rem,11svh)] pb-[max(5.5rem,11svh)] text-center"
                    exit={{ opacity: 0, scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                >
                    <KupuKupu />
                    {/* Nama di atas medali */}
                    <Layer from={{ y: -30, opacity: 0 }} delay={0.3} className="relative">
                        <SiluetRumah className="mx-auto w-20 lg:w-[min(7rem,13svh)]" />
                        <p className="mt-2 font-cormorant text-2xl italic">The Wedding of</p>
                        <h1 className="mt-1 font-cinzel text-[clamp(2rem,10vw,2.6rem)] leading-tight font-bold lg:text-[min(3.75rem,7svh)]"><span className="kilau">{pasangan}</span></h1>
                    </Layer>
                    {/* Nama tamu di bawah medali */}
                    <Layer from={{ y: 30, opacity: 0 }} delay={0.6} className="relative w-full max-w-80 lg:max-w-lg">
                        <GuestCard
                            guestName={guestName}
                            handleOpen={handleOpen}
                            sapaan="Kepada Yth. Bapak/Ibu/Saudara/i"
                            nameClass="font-cormorant text-3xl leading-tight text-[#f3d77c]"
                            buttonClass={tombol}
                        />
                    </Layer>
                </motion.div>
            </motion.div>
        </>
    );
}

// Titik tengah pintu rumah. Semua lapisan membesar dari titik ini supaya kamera seperti berjalan masuk
const asalKamera = "50% calc(100% - var(--pintu))";

// Adegan pembuka, digerakkan oleh scroll: senja jadi malam, pintu rumah gadang terbuka, lalu tamu disambut di dalam
function Pembuka({ guestName }) {
    const sceneRef = useRef(null);
    const reducedMotion = useReducedMotion();
    const diam = useMotionValue(0);
    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });
    const maju = reducedMotion ? diam : scrollYProgress;

    // 1. Matahari turun dan malam datang
    const malam = useTransform(maju, [0.02, 0.32], [0, 1]);
    const turunMatahari = useTransform(maju, [0, 0.3], ["0svh", "44svh"]);
    const petunjuk = useTransform(maju, [0.02, 0.1], [1, 0]);
    const namaHilang = useTransform(maju, [0.24, 0.38], [1, 0]);
    const naikNama = useTransform(maju, [0.24, 0.4], [0, -90]);

    // 2. Kamera mendekat, pintu terbuka
    const zoomGunung = useTransform(maju, [0.34, 0.84], [1, 1.7], { ease: easeIn });
    const zoomRumah = useTransform(maju, [0.34, 0.84], [1, 7.5], { ease: easeIn });
    const zoomDepan = useTransform(maju, [0.34, 0.7], [1, 2.6], { ease: easeIn });
    const turunDepan = useTransform(maju, [0.34, 0.7], ["0svh", "42svh"], { ease: easeIn });
    const keTengah = useTransform(maju, [0.34, 0.84], ["0svh", "-26svh"], { ease: easeIn });
    const daunKiri = useTransform(maju, [0.44, 0.62], [0, -100]);
    const daunKanan = useTransform(maju, [0.44, 0.62], [0, 100]);

    // 3. Cahaya dari dalam memenuhi layar, lalu nama tamu muncul
    const cahaya = useTransform(maju, [0.5, 0.8], [0, 1], { ease: easeIn });
    const munculCahaya = useTransform(maju, [0.55, 0.62], [0, 1]);
    const terang = useTransform(maju, [0.7, 0.8], [0, 1]);
    const sambutan = useTransform(maju, [0.77, 0.87], [0, 1]);
    const naikSambutan = useTransform(maju, [0.77, 0.87], [40, 0]);

    return (
        <>
            <section ref={sceneRef} className={`relative bg-tanah text-krem ${reducedMotion ? "" : "h-[300svh]"}`}>
                <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden text-center font-lora [--rumah:min(94vw,78svh)] [--pintu:calc(15svh+var(--rumah)*0.163)]">
                    {/* Langit senja, lalu malam */}
                    <div className="absolute inset-0 bg-linear-to-b from-arang via-minang via-50% to-senja to-75%" />
                    <motion.div style={{ opacity: malam }} className="absolute inset-0"><LangitMalam /></motion.div>
                    <motion.div style={{ y: turunMatahari }} className="absolute inset-x-0 bottom-[36svh] lg:bottom-[30svh]">
                        <Layer from={{ y: 240, opacity: 0 }} delay={0.9} duration={2.4} className="mx-auto size-[min(15rem,28svh)] rounded-full bg-[#f6cf6b] shadow-[0_0_110px_45px_#e6a23c88] lg:size-[34svh]" />
                    </motion.div>

                    {/* Gunung dan tanah */}
                    <motion.div style={{ scale: zoomGunung, transformOrigin: asalKamera }} className="absolute inset-0">
                        <Layer from={{ y: 200, opacity: 0 }} delay={1.1} className="absolute inset-x-0 bottom-[10svh] h-[46svh]"><ImageRow src={gunung} tembus className="h-full" /></Layer>
                        <motion.div style={{ opacity: malam }} className="absolute inset-x-0 bottom-0 h-[58svh] bg-linear-to-t from-[#0b0610] via-[#0b0610]/70 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 h-[24svh] bg-linear-to-t from-tanah via-tanah to-transparent" />
                    </motion.div>

                    {/* Rumah gadang, pintunya di titik asal kamera */}
                    <motion.div style={{ scale: zoomRumah, y: keTengah, transformOrigin: asalKamera }} className="absolute inset-0">
                        <Layer from={{ y: 220, scale: 0.85, opacity: 0 }} delay={1.5} className="absolute bottom-[15svh] left-1/2 -ml-[calc(var(--rumah)/2)] w-(--rumah)">
                            <RumahGadang malam={malam}>
                                <div className="absolute top-[65.4%] left-[46.3%] h-[17.7%] w-[7.4%] bg-[#fff3d0] shadow-[0_0_18px_4px_#ffc65a99] perspective-[160px]">
                                    <motion.div style={{ rotateY: daunKiri }} className="absolute inset-y-0 left-0 w-1/2 origin-left border-[0.5px] border-songket bg-minang" />
                                    <motion.div style={{ rotateY: daunKanan }} className="absolute inset-y-0 right-0 w-1/2 origin-right border-[0.5px] border-songket bg-minang" />
                                </div>
                            </RumahGadang>
                        </Layer>
                    </motion.div>

                    {/* Kelapa dan bunga di depan, menyingkir saat kamera maju */}
                    <motion.div style={{ scale: zoomDepan, transformOrigin: asalKamera }} className="absolute inset-0">
                        {["kiri", "kanan"].map((sisi) => (
                            <Layer
                                key={sisi}
                                from={{ x: sisi === "kiri" ? -220 : 220, rotate: sisi === "kiri" ? -25 : 25 }}
                                delay={sisi === "kiri" ? 1.9 : 2.1}
                                className={`absolute bottom-[4svh] h-[54svh] lg:h-[74svh] ${sisi === "kiri" ? "-left-[26%] lg:left-[1%]" : "-right-[26%] lg:right-[1%]"}`}
                            >
                                <div className={`h-full ${sisi === "kanan" ? "-scale-x-100" : ""}`}>
                                    <img src={kelapa} alt="" className="ayun h-full max-w-none origin-bottom" />
                                </div>
                            </Layer>
                        ))}
                        <motion.div style={{ y: turunDepan }} className="absolute inset-x-0 -bottom-1 h-[26svh]">
                            <Layer from={{ y: "105%" }} delay={2.4} className="h-full"><ImageRow src={bunga} className="h-full" /></Layer>
                        </motion.div>
                    </motion.div>

                    {/* Nama mempelai */}
                    <motion.div style={{ y: naikNama, opacity: namaHilang }} className="absolute inset-x-0 top-[12svh] lg:top-[9svh]">
                        <Layer from={{ y: 30, opacity: 0 }} delay={2.8}>
                            <h2 className="font-cinzel text-[clamp(2rem,10.5vw,3.1rem)] leading-tight font-bold lg:text-[min(6.5vw,10svh)]"><span className="kilau">{pasangan}</span></h2>
                        </Layer>
                        <Layer from={{ y: 30, opacity: 0 }} delay={3.1}>
                            <Ornamen className="text-[#f3d77c]" />
                            <p className="mt-1 font-cormorant text-2xl [text-shadow:0_2px_8px_#000] lg:text-3xl">{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
                            {/* Hashtag diberi bayangan gelap supaya tetap terbaca di atas matahari */}
                            <p className="mt-2 font-cormorant text-xl font-bold italic text-krem [text-shadow:0_1px_4px_#000,0_0_14px_#000]">{shared.hashtag}</p>
                        </Layer>
                        <KupuKupu />
                    </motion.div>

                    <motion.div style={{ opacity: namaHilang }} className="absolute inset-x-0 top-0">
                        <Layer from={{ y: "-100%" }} delay={1.2}><SongketLengkung className="text-songket" /></Layer>
                    </motion.div>

                    {!reducedMotion && (
                        <>
                            <motion.div style={{ opacity: petunjuk }} className="absolute inset-x-0 bottom-[5svh]">
                                <Layer from={{ y: 20, opacity: 0 }} delay={4}>
                                    <span className="apung inline-block rounded-full bg-tanah/85 px-5 py-2 text-sm text-[#f3d77c]">Geser ke bawah, silakan masuk</span>
                                </Layer>
                            </motion.div>

                            {/* Cahaya dari dalam rumah */}
                            <motion.div aria-hidden="true" style={{ y: keTengah }} className="pointer-events-none absolute inset-x-0 bottom-(--pintu)">
                                <motion.div style={{ scale: cahaya, opacity: munculCahaya }} className="absolute left-1/2 size-[260vmax] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,#fff8e6_30%,#ffe3a1_55%,transparent)]" />
                            </motion.div>
                            <motion.div aria-hidden="true" style={{ opacity: terang }} className="pointer-events-none absolute inset-0 bg-krem"><SongketField className="text-minang/[0.06]" /></motion.div>

                            {/* Tamu disambut dengan namanya */}
                            <motion.div style={{ opacity: sambutan, y: naikSambutan }} className="absolute inset-0 grid place-content-center px-8 text-tanah">
                                <SiluetRumah className="mx-auto w-28 lg:w-40" />
                                <p className="mt-6 font-cormorant text-2xl italic lg:text-3xl">Selamat datang di baralek kami</p>
                                <p className="mt-2 font-cinzel text-[clamp(1.9rem,9vw,2.75rem)] leading-tight font-bold break-words text-minang lg:text-7xl">{guestName}</p>
                                <Ornamen />
                            </motion.div>
                        </>
                    )}
                </div>
                {!reducedMotion && <SongketBand className="absolute inset-x-0 bottom-0 bg-minang text-songket" />}
            </section>
        </>
    );
}

// Pemandangan panel laptop: malam berjalan seiring undangan dibaca, lalu fajar terbit di bagian penutup
function Pemandangan() {
    const { scrollYProgress } = useScroll();
    const malam = useTransform(scrollYProgress, [0.8, 0.98], [1, 0]);
    const terbit = useTransform(scrollYProgress, [0.8, 1], ["46svh", "0svh"]);
    const bulanX = useTransform(scrollYProgress, [0.15, 0.85], ["10cqw", "78cqw"]);
    // Titik tertinggi bulan tetap di bawah menu, supaya menunya terbaca
    const bulanY = useTransform(scrollYProgress, [0.15, 0.5, 0.85], ["44svh", "37svh", "48svh"]);

    return (
        <>
            <div className="absolute inset-0 bg-linear-to-b from-[#2b1a3a] via-minang via-45% to-senja to-75%" />
            <motion.div style={{ opacity: malam }} className="absolute inset-0"><LangitMalam /></motion.div>
            <motion.div style={{ x: bulanX, y: bulanY, opacity: malam }} className="absolute top-0 left-0 size-[9svh] rounded-full bg-[#fff3d0] shadow-[0_0_60px_18px_#ffe9ae55]" />
            <motion.div style={{ y: terbit }} className="absolute inset-x-0 bottom-[34svh]">
                <div className="mx-auto size-[34svh] rounded-full bg-[#f6cf6b] shadow-[0_0_110px_45px_#e6a23c88]" />
            </motion.div>
            <ImageRow src={gunung} tembus className="absolute inset-x-0 bottom-[8svh] h-[44svh]" />
            <motion.div style={{ opacity: malam }} className="absolute inset-x-0 bottom-0 h-[54svh] bg-linear-to-t from-[#0b0610] via-[#0b0610]/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[20svh] bg-linear-to-t from-tanah via-tanah to-transparent" />
            <div className="absolute bottom-[12svh] left-1/2 w-[min(80cqw,72svh)] -translate-x-1/2"><RumahGadang malam={malam} /></div>
            <ImageRow src={bunga} className="absolute inset-x-0 -bottom-1 h-[21svh]" />
            <SongketLengkung className="absolute inset-x-0 top-0 text-songket" />

            <div className="absolute inset-x-0 top-[11svh] px-6 text-center">
                <p className="font-cinzel text-[min(9cqw,9svh)] leading-tight font-bold whitespace-nowrap"><span className="kilau">{pasangan}</span></p>
                <p className="mt-1 font-cormorant text-2xl [text-shadow:0_2px_8px_#000]">{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
            </div>
        </>
    );
}

// Panel kiri di laptop
function Panel() {
    return (
        <>
            <DesktopPanel
                menu={menu}
                scene={Pemandangan}
                className="bg-tanah font-lora text-krem"
                navClass="inset-x-0 top-[calc(11svh+1.25*min(9cqw,9svh)+3rem)] flex-wrap justify-center gap-x-1 px-6"
                buttonClass="border-b-2 border-transparent px-3 py-2 [text-shadow:0_1px_6px_#000]"
                activeClass="border-songket! text-[#f3d77c]"
            />
        </>
    );
}

// Foto mempelai berbingkai kubah di satu sisi, keterangan di sisi lain
function Mempelai({ orang, fotoKanan, cermin, from }) {
    return (
        <>
            <Reveal from={from} className={`flex items-center gap-4 ${fotoKanan ? "flex-row-reverse text-right" : "text-left"}`}>
                <div className="relative w-[46%] shrink-0">
                    <Medallion className="putar absolute! -inset-[16%] opacity-25" />
                    <div className="kubah relative aspect-[3/4] w-full bg-songket p-[3px]">
                        {orang.foto
                            ? <img src={orang.foto} alt={orang.nama} className={`kubah size-full object-cover ${cermin ? "-scale-x-100" : ""}`} style={{ objectPosition: orang.posisi }} />
                            : <div className="kubah grid size-full place-items-center bg-minang font-cinzel text-4xl text-songket">{orang.nama[0]}</div>}
                    </div>
                </div>
                <div className="min-w-0 flex-1">
                    <h3 className="font-cormorant text-2xl leading-tight font-bold text-minang">{orang.nama}</h3>
                    <Ornamen className={`w-28! text-songket ${fotoKanan ? "ms-0!" : "me-0!"}`} />
                    <p className="mt-2 text-sm leading-relaxed">{orang.orangTua}</p>
                </div>
            </Reveal>
        </>
    );
}

// Penutup: malam berganti fajar, matahari terbit di belakang rumah gadang
function Penutup() {
    const sceneRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start end", "end end"] });
    const malam = useTransform(scrollYProgress, [0.45, 0.95], [1, 0]);
    const terbit = useTransform(scrollYProgress, [0.45, 1], ["30svh", "0svh"]);

    return (
        <>
            <footer ref={sceneRef} className="relative overflow-hidden bg-tanah px-8 pt-36 pb-[56svh] text-center lg:pb-[34svh]">
                <div className="absolute inset-0 bg-linear-to-b from-[#1a1226] via-minang via-60% to-senja" />
                <motion.div style={{ opacity: malam }} className="absolute inset-0"><LangitMalam /></motion.div>
                <motion.div style={{ y: terbit }} className="absolute inset-x-0 bottom-[25svh] lg:hidden">
                    <div className="mx-auto size-[24svh] rounded-full bg-[#f6cf6b] shadow-[0_0_90px_36px_#e6a23c88]" />
                </motion.div>
                <ImageRow src={gunung} tembus className="absolute inset-x-0 bottom-[2svh] h-[34svh]" />
                <div className="absolute inset-x-0 bottom-0 h-[16svh] bg-linear-to-t from-tanah to-transparent" />
                {/* Di laptop rumahnya sudah ada di panel kiri */}
                <div className="absolute bottom-[8svh] left-1/2 w-[min(84%,48svh)] -translate-x-1/2 lg:hidden"><RumahGadang malam={malam} /></div>
                <ImageRow src={bunga} className="absolute inset-x-0 -bottom-1 h-[17svh]" />
                <SongketBand className="absolute inset-x-0 top-0 bg-minang text-songket" flip />
                <Reveal className="relative">
                    <p>{shared.penutup}</p>
                    <p className="mt-6 font-cormorant text-2xl leading-snug text-[#f3d77c]">{shared.salamPenutup}</p>
                    <p className="mt-10">Kami yang berbahagia,</p>
                    <p className="mt-2 font-cinzel text-3xl font-bold"><span className="kilau">{pasangan}</span></p>
                    <p className="mt-2">beserta keluarga besar</p>
                </Reveal>
                <Reveal className="relative mt-12">
                    <p>Bagikan momen bahagia kami dengan</p>
                    <p className="mt-1 font-cormorant text-3xl text-[#f3d77c] break-all">{shared.hashtag}</p>
                    <CopyButton text={shared.hashtag} label="Salin hashtag" className={`mt-4 ${tombol}`} />
                </Reveal>
            </footer>
        </>
    );
}

export default function VersiPria() {
    const [searchParams] = useSearchParams();

    return (
        <>
            <InvitationLayout
                title={`Undangan Baralek ${pasangan}`}
                cover={Cover}
                music={lagu}
                outerClass={`bg-arang [--medali-garis:#d4af37] ${hijau ? "hijau-pria [--medali:#3d5232]" : "[--medali:#7a1f1f]"}`}
                className="bg-tanah font-lora text-[15px] leading-relaxed lining-nums text-krem"
                musicClass="rounded-full border-2 border-tanah bg-songket text-tanah"
                opening={Pembuka}
                panel={Panel}
                particles={hijau ? "daun" : "kelopakEmas"}
                burstColors={hijau ? ["#d4af37", "#f3d77c", "#9fb68a"] : ["#d4af37", "#f3d77c", "#b3261e"]}
            >
                {/* Bentuk kubah untuk bingkai foto mempelai */}
                <KubahClip />

                {/* Salam dan hadis */}
                <section className="relative overflow-hidden bg-tanah px-7 py-28 text-center">
                    <Cahaya />
                    <TepiBunga />
                    <Reveal className="relative">
                        <p className="font-cormorant text-3xl leading-snug text-songket">{versiB.salam}</p>
                        <p className="mt-5">{versiB.pembuka}</p>
                    </Reveal>
                    <Reveal from="zoom" className="relative mt-10">
                        <Ornamen />
                        <p dir="rtl" lang="ar" className="mt-6 font-arab text-2xl leading-[2]">{versiB.arab}</p>
                        <p className="mt-5">{versiB.kutipan}</p>
                        <p className="mt-3 font-bold text-[#f3d77c]">{versiB.sumber}</p>
                    </Reveal>
                </section>

                {/* Mempelai */}
                <section id="mempelai" className="relative bg-krem text-center text-tanah">
                    <SongketField className="text-minang/[0.06]" />
                    <SongketBand className="relative bg-minang text-songket" flip />
                    <div className="relative overflow-hidden px-7 py-16">
                        <h2 className={`${judul} text-minang`}>Mempelai</h2>
                        <Ornamen />
                        <div className="mt-12" />
                        {/* Pria: keterangan kiri, foto kanan. Wanita: foto kiri, keterangan kanan */}
                        <Mempelai orang={pria} from="kiri" fotoKanan />
                        <p className="napas my-8 font-cinzel text-5xl text-songket">&amp;</p>
                        {/* Foto wanita dicerminkan supaya menghadap ke pria */}
                        <Mempelai orang={wanita} from="kanan" cermin />
                    </div>
                    <SongketBand className="relative bg-minang text-songket" />
                </section>

                {/* Selingan foto berdua yang memudar ke bagian acara */}
                <section className="relative h-[75svh] max-h-[620px] overflow-hidden bg-tanah">
                    <img src={fotoSelingan} alt={`${pria.panggilan} dan ${wanita.panggilan}`} className="ken-burns size-full object-cover object-[50%_20%]" />
                    <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent via-55% to-tanah" />
                    <Reveal className="absolute inset-x-0 bottom-10 px-6 text-center">
                        <p className="font-cormorant text-2xl italic">Dua hati, satu tujuan</p>
                        <p className="mt-1 font-cinzel text-3xl font-bold"><span className="kilau">{pasangan}</span></p>
                    </Reveal>
                </section>

                {/* Acara */}
                <section id="acara" className="relative overflow-hidden bg-linear-to-b from-tanah via-minang to-tanah px-6 pt-10 pb-20 text-center">
                    <Cahaya />
                    <SongketField className="text-songket/10" />
                    <div className="relative">
                        <Reveal>
                            <h2 className={`${judul} text-songket`}>Save the Date</h2>
                            <Ornamen />
                            <Countdown
                                target={acaraUtama.mulai}
                                className="mt-8 gap-2"
                                boxClass="rounded-t-full rounded-b-2xl border border-songket/70 bg-tanah/70 pt-6 pb-3"
                                numberClass="font-cormorant text-4xl lining-nums text-songket"
                                labelClass="text-base"
                            />
                        </Reveal>
                        {versiB.acara.map((acara) => (
                            <Reveal key={acara.nama} from="zoom" className="mt-10 rounded-t-[7rem] border border-songket bg-krem p-2 text-tanah shadow-[0_0_40px_#d4af3740]">
                                <div className="rounded-t-[6.5rem] border border-songket/60 px-4 pt-10 pb-9">
                                    <SiluetRumah className="mx-auto w-40" />
                                    <h3 className="mt-3 font-cinzel text-3xl font-bold text-minang">{acara.nama}</h3>
                                    <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                                        <span className="border-y border-songket py-2">{acara.hari}</span>
                                        <span className="font-cormorant text-7xl leading-none text-minang">{acara.tanggal}</span>
                                        <span className="border-y border-songket py-2">{acara.bulan}</span>
                                    </div>
                                    <p className="mt-4">{acara.jam}</p>
                                    <p className="mt-4 font-bold text-minang">{acara.tempat}</p>
                                    <p>{acara.alamat}</p>
                                    <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={`mt-6 ${tombol}`}>Lihat lokasi</a>
                                    <br />
                                    <a href={getCalendarUrl(acara, pasangan)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block py-2 underline underline-offset-4">Simpan ke kalender</a>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* Galeri */}
                <section id="galeri" className="relative overflow-hidden bg-tanah px-5 py-28">
                    <Cahaya />
                    <TepiBunga />
                    <h2 className={`relative ${judul} text-songket`}>Our Moments</h2>
                    <Ornamen className="relative text-songket" />
                    <p className="relative mt-2 text-center">Lempar fotonya ke samping, atau ketuk untuk memperbesar.</p>
                    <Reveal from="zoom" className="relative">
                        <PhotoStack
                            photos={shared.galeri}
                            photoClass="border-2 border-songket bg-tanah p-2 shadow-xl"
                            buttonClass="rounded-full border border-songket text-[#f3d77c] transition-colors hover:bg-songket hover:text-tanah"
                        />
                    </Reveal>
                </section>

                {/* Cerita */}
                {shared.cerita.length > 0 && (
                    <section className="bg-krem text-tanah">
                        <SongketBand className="bg-minang text-songket" flip />
                        <div className="px-6 py-16">
                            <h2 className={`${judul} text-minang`}>Perjalanan kami</h2>
                            <ol className="mt-10 ml-5 border-l-2 border-songket">
                                {shared.cerita.map((cerita) => (
                                    <li key={cerita.tahun} className="relative pb-10 pl-10 last:pb-0">
                                        <Medallion className="absolute! -top-1 -left-[21px] size-10" />
                                        <Reveal from="kanan">
                                            <p className="font-cormorant text-3xl text-minang">{cerita.tahun}</p>
                                            <h3 className="font-bold">{cerita.judul}</h3>
                                            <p>{cerita.isi}</p>
                                        </Reveal>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                )}

                {/* RSVP */}
                <section id="kehadiran" className="relative overflow-hidden bg-minang px-6 py-28">
                    <TepiBunga />
                    <h2 className={`relative ${judul} text-[#f3d77c]`}>Konfirmasi kehadiran</h2>
                    <Ornamen className="relative mb-8 text-[#f3d77c]" />
                    <Reveal className="relative border border-songket bg-krem p-6 text-tanah">
                        <RsvpForm
                            simpanKe={sheetUrl ? "pria" : ""}
                            kartu={kartu}
                            inputClass="w-full border border-minang/60 bg-white px-4 py-3"
                            buttonClass={tombol}
                            pilihanClass="border border-minang/60 bg-white has-checked:bg-minang has-checked:text-krem"
                        />
                    </Reveal>
                </section>

                {/* Love gift */}
                <section id="kado" className="relative overflow-hidden bg-arang px-6 py-20 text-center">
                    <Cahaya />
                    <SongketField className="text-songket/10" />
                    <div className="relative">
                        <h2 className={`${judul} text-songket`}>Love Gift</h2>
                        <Ornamen />
                        <p className="mx-auto mt-3 max-w-80">Doa Anda sudah lebih dari cukup. Bila ingin mengirim tanda kasih, bisa lewat sini.</p>
                        <Envelope
                            rekening={versiB.rekening}
                            alamatKado={shared.alamatKado}
                            warna={hijau ? { badan: "#3d5232", tutup: "#2c3d25", garis: "#d4af37" } : { badan: "#7a1f1f", tutup: "#5c1414", garis: "#d4af37" }}
                            cardClass="border border-songket bg-krem text-tanah"
                            numberClass="font-cormorant text-minang"
                            buttonClass={tombol}
                        />
                    </div>
                </section>

                {/* Ucapan */}
                <section id="ucapan" className="bg-krem text-tanah">
                    <SongketBand className="bg-minang text-songket" flip />
                    <div className="relative overflow-hidden px-6 py-28">
                        <TepiBunga />
                        <h2 className={`relative ${judul} text-minang`}>Ucapan dan doa</h2>
                        <Ornamen className="relative mb-8 text-songket" />
                        <div className="relative">
                            <WishForm
                                simpanKe={sheetUrl ? "pria" : ""}
                                ucapan={shared.ucapan}
                                namaAwal={searchParams.get("to")?.trim().slice(0, 60)}
                                tanyaKehadiran={false}
                                inputClass="w-full border border-minang/60 bg-white px-4 py-3"
                                buttonClass="cursor-pointer bg-minang px-7 py-3 font-bold text-krem transition-colors hover:bg-tanah"
                                itemClass="border-t border-minang/30 py-4"
                            />
                        </div>
                    </div>
                    <SongketBand className="bg-minang text-songket" />
                </section>

                {/* Penutup */}
                <Penutup />
            </InvitationLayout>
        </>
    );
}
