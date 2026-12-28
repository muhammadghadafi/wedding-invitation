import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useSearchParams } from "react-router";
import bukitAsli from "../assets/wanita/bukit.webp";
import bukitHijau from "../assets/wanita/bukit-hijau.webp";
import bunga1Asli from "../assets/wanita/bunga-1.webp";
import bunga1Hijau from "../assets/wanita/bunga-1-hijau.webp";
import bunga2Asli from "../assets/wanita/bunga-2.webp";
import bunga2Hijau from "../assets/wanita/bunga-2-hijau.webp";
import bunga3Asli from "../assets/wanita/bunga-3.webp";
import bunga3Hijau from "../assets/wanita/bunga-3-hijau.webp";
import rangkaianAsli from "../assets/wanita/rangkaian.webp";
import rangkaianHijau from "../assets/wanita/rangkaian-hijau.webp";
import ranting from "../assets/wanita/ranting.webp";
import sudutAsli from "../assets/wanita/sudut.webp";
import sudutHijau from "../assets/wanita/sudut-hijau.webp";
import lagu from "../assets/musik/contoh.wav";
import Butterfly from "../components/Butterfly";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import DesktopPanel from "../components/DesktopPanel";
import Envelope from "../components/Envelope";
import InvitationLayout from "../components/InvitationLayout";
import Ombak from "../components/Ombak";
import PhotoStack from "../components/PhotoStack";
import Reveal from "../components/Reveal";
import RsvpForm from "../components/RsvpForm";
import { GuestCard, ImageRow } from "../components/Scene";
import WishForm from "../components/WishForm";
import { shared, versiA } from "../constants/pesanan";
import sheetUrl from "../constants/sheetUrl";
import { getCalendarUrl } from "../helpers/calendar";

const { pria, wanita } = shared;
const pasangan = `${wanita.panggilan} & ${pria.panggilan}`;
const acaraUtama = versiA.acara[0];
const tombol = "inline-block cursor-pointer whitespace-nowrap rounded-full bg-dusty px-7 py-3 font-semibold text-kopi transition-colors hover:bg-gold";
const judul = "text-center font-playfair text-3xl leading-tight text-kopi";

// Tema utama hijau (Garden Green). Versi pink masih bisa dibuka dengan ?tema=pink
const hijau = new URLSearchParams(window.location.search).get("tema") !== "pink";
const bukit = hijau ? bukitHijau : bukitAsli;
const bunga1 = hijau ? bunga1Hijau : bunga1Asli;
const bunga2 = hijau ? bunga2Hijau : bunga2Asli;
const bunga3 = hijau ? bunga3Hijau : bunga3Asli;
const rangkaian = hijau ? rangkaianHijau : rangkaianAsli;
const sudut = hijau ? sudutHijau : sudutAsli;
const ombak = hijau ? ["#b7c9a380", "#c9a66b66", "#4d6a39cc"] : ["#e8a0b480", "#c9a66b66", "#a3486acc"];
const noda = [
    { warna: hijau ? "#b7c9a3" : "#e8a0b4", gaya: "-left-1/3 top-[-10%] size-[90vmax] max-h-[700px] max-w-[700px] lg:max-h-none lg:max-w-none", jeda: "0s" },
    { warna: hijau ? "#ece6c6" : "#f6d7a8", gaya: "-right-1/3 top-[35%] size-[80vmax] max-h-[620px] max-w-[620px] lg:max-h-none lg:max-w-none", jeda: "-6s" },
    { warna: hijau ? "#8fa97a" : "#d98aa3", gaya: "-left-1/4 bottom-[-15%] size-[85vmax] max-h-[660px] max-w-[660px] lg:max-h-none lg:max-w-none", jeda: "-11s" }
];
const lengkung = "M8 420V150A142 142 0 0 1 292 150V420Z";

// Bagian yang ada di menu panel laptop, masing-masing dengan foto latarnya
const menu = [
    { id: "mempelai", nama: "Mempelai", foto: shared.galeri[3] },
    { id: "acara", nama: "Acara", foto: shared.galeri[5] },
    { id: "galeri", nama: "Galeri", foto: shared.galeri[0] },
    { id: "kehadiran", nama: "Kehadiran", foto: shared.galeri[2] },
    { id: "kado", nama: "Kado", foto: shared.galeri[1] },
    { id: "ucapan", nama: "Ucapan", foto: shared.galeri[4] }
];

// Tanaman di panel laptop: letak, tinggi, dan kapan mulai tumbuh (0 = awal halaman, 1 = akhir).
// Empat tanaman pertama pendek supaya menu di atasnya tetap terbaca
const tanaman = Array.from({ length: 15 }, (_, index) => ({
    kiri: index * 7.1,
    tinggi: index < 4 ? [9, 8, 10, 15][index] : [19, 27, 15, 23, 31][index % 5],
    bunga: [bunga1, bunga2, bunga3][index % 3],
    mulai: 0.14 + (((index * 7) % 15) / 15) * 0.66
}));

// Isi dan gaya kartu tamu yang muncul setelah konfirmasi hadir
const kartu = {
    pasangan,
    judulAcara: versiA.acara.map((acara) => acara.nama).join(" & "),
    acara: acaraUtama,
    gaya: {
        latar: hijau ? "#fbfcf6" : "#fffaf8",
        teks: hijau ? "#2e3a29" : "#4a3b3f",
        aksen: hijau ? "#4d6a39" : "#a3486a",
        garis: "#c9a66b",
        judul: { font: "'Playfair Display'", style: "italic" },
        isi: "Poppins",
        hiasan: [
            { src: sudut, x: 190, y: 190, lebar: 440, tinggi: 440 },
            { src: sudut, x: 900, y: 1260, lebar: 420, tinggi: 420, putar: 180 }
        ]
    }
};

// Latar cat air: noda warna yang bergeser pelan, ditambah tekstur kertas
function LatarCatAir({ className = "" }) {
    return (
        <>
            <div aria-hidden="true" className={`pointer-events-none overflow-hidden bg-susu ${className}`}>
                {noda.map((item) => (
                    <div
                        key={item.warna}
                        className={`cat-air absolute rounded-full opacity-60 ${item.gaya}`}
                        style={{ background: `radial-gradient(circle, ${item.warna} 0%, transparent 66%)`, animationDelay: item.jeda }}
                    />
                ))}
                <svg className="absolute inset-0 size-full opacity-25 mix-blend-multiply">
                    <filter id="tekstur-kertas">
                        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" stitchTiles="stitch" />
                        <feColorMatrix values="0 0 0 0 .6  0 0 0 0 .4  0 0 0 0 .45  0 0 0 .55 0" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#tekstur-kertas)" />
                </svg>
            </div>
        </>
    );
}

// Garis emas berbentuk lengkung yang digambar pelan
function GarisLengkung({ delay = 0, className = "" }) {
    return (
        <>
            <svg viewBox="0 0 300 428" preserveAspectRatio="none" className={`pointer-events-none absolute size-full overflow-visible ${className}`} aria-hidden="true">
                <motion.path
                    d={lengkung}
                    fill="none"
                    stroke="#c9a66b"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.4, delay, ease: "easeInOut" }}
                />
            </svg>
        </>
    );
}

// Kotak seukuran lengkungan foto, tempat menempelkan garis emas dan bunga di sekelilingnya
function TepiLengkung({ children }) {
    return (
        <>
            <div className="pointer-events-none absolute top-(--atas) left-1/2 h-(--tinggi) w-(--lebar) -translate-x-1/2">
                {children}
            </div>
        </>
    );
}

// Cover: foto dalam lengkungan. Saat dibuka, bunga menyingkir seperti gerbang dan fotonya membesar memenuhi layar
function Cover({ guestName, handleOpen }) {
    const bungaSudut = [
        { gaya: "-top-6 -right-14", putar: "rotate-90", keluar: { x: "110%", y: "-60%" } },
        { gaya: "-bottom-6 -left-14", putar: "-rotate-90", keluar: { x: "-110%", y: "60%" } },
        { gaya: "-bottom-6 -right-14", putar: "rotate-180", keluar: { x: "110%", y: "60%" } },
        // Sudut kiri atas hanya di laptop, di HP terlalu ramai
        { gaya: "-top-6 -left-14 hidden lg:block", putar: "", keluar: { x: "-110%", y: "-60%" } }
    ];

    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 overflow-x-hidden overflow-y-auto [scrollbar-width:none] font-poppins text-kopi"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
            >
                <div className="panggung-foto relative h-svh min-h-[620px] overflow-hidden">
                    <LatarCatAir className="absolute inset-0" />

                    <motion.div
                        className="foto-lengkung"
                        initial={{ "--bingkai": 1 }}
                        exit={{ "--bingkai": 0 }}
                        transition={{ duration: 1.25, delay: 0.2, ease: [0.7, 0, 0.2, 1] }}
                    >
                        <img src={shared.pembuka.foto} alt={shared.pembuka.alt} />
                    </motion.div>
                    <TepiLengkung>
                        <motion.div className="absolute -inset-2.5 rounded-t-full border border-gold outline-1 outline-offset-4 outline-gold/50" exit={{ opacity: 0, scale: 1.3 }} transition={{ duration: 0.4 }} />
                    </TepiLengkung>

                    {bungaSudut.map((item) => (
                        <motion.div
                            key={item.gaya}
                            className={`pointer-events-none absolute w-[min(58%,260px)] lg:w-[min(36vw,58svh)] ${item.gaya}`}
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ ...item.keluar, scale: 1.7 }}
                            transition={{ duration: 1.3, ease: [0.5, 0, 0.2, 1] }}
                        >
                            <div className={item.putar}><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                        </motion.div>
                    ))}
                    <motion.div
                        className="pointer-events-none absolute inset-x-0 -bottom-[3cqh] h-[19cqh]"
                        initial={{ y: "60%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "120%" }}
                        transition={{ duration: 1.1, ease: [0.5, 0, 0.2, 1] }}
                    >
                        <ImageRow src={rangkaian} className="h-full" />
                    </motion.div>

                    <motion.div
                        className="absolute inset-x-0 top-[58cqh] px-6 text-center"
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 30, opacity: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="font-playfair text-sm tracking-[0.2em] uppercase">The Wedding of</p>
                        <h1 className="mt-1 font-playfair text-[clamp(2rem,10vw,2.75rem)] leading-tight whitespace-nowrap italic text-mawar lg:text-6xl">{wanita.panggilan} <span className="font-vibes text-gold not-italic">&amp;</span> {pria.panggilan}</h1>
                        <GuestCard
                            guestName={guestName}
                            handleOpen={handleOpen}
                            sapaan="Kepada Yth. Bapak/Ibu/Saudara/i"
                            className="mx-auto mt-2 max-w-96 px-3 text-sm lg:mt-4"
                            nameClass="font-playfair text-xl"
                            buttonClass={tombol}
                        />
                    </motion.div>
                </div>
            </motion.div>
        </>
    );
}

// Adegan pembuka, digerakkan oleh scroll: foto selebar layar mengecil masuk ke lengkungan, lalu taman mekar di sekelilingnya
function Pembuka() {
    const sceneRef = useRef(null);
    const reducedMotion = useReducedMotion();
    const selesai = useMotionValue(1);
    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });
    const maju = reducedMotion ? selesai : scrollYProgress;

    // 1. Nama besar di atas foto menghilang, foto masuk ke bingkai
    const judulBesar = useTransform(maju, [0, 0.26], [1, 0]);
    const naikJudul = useTransform(maju, [0, 0.26], [0, -80]);
    const bingkai = useTransform(maju, [0.04, 0.6], [0, 1]);
    const gelap = useTransform(maju, [0, 0.45], [1, 0]);

    // 2. Bunga mekar, lalu nama dan tanggal muncul di bawah foto
    const mekar = useTransform(maju, [0.42, 0.78], [0, 1]);
    const naikBunga = useTransform(maju, [0.42, 0.78], ["110%", "0%"]);
    const isi = useTransform(maju, [0.62, 0.82], [0, 1]);
    const naikIsi = useTransform(maju, [0.62, 0.82], [40, 0]);

    const buket = [
        { gaya: "-bottom-[16%] -left-[40%] w-[72%]", putar: "-rotate-90" },
        // Kanan = cerminan buket kiri supaya simetris
        { gaya: "-bottom-[16%] -right-[40%] w-[72%]", putar: "rotate-90 -scale-x-100" }
    ];

    return (
        <>
            <section ref={sceneRef} className={`relative font-poppins text-kopi ${reducedMotion ? "" : "h-[250svh]"}`}>
                <div className="panggung-foto sticky top-0 h-svh min-h-[620px] overflow-hidden text-center">
                    <motion.div style={{ opacity: mekar }} className="absolute inset-x-0 bottom-0 h-[50cqh]"><ImageRow src={bukit} tembus className="h-full opacity-70" /></motion.div>

                    {/* Bunga di sudut atas, di belakang foto */}
                    <motion.div style={{ scale: mekar }} className="pointer-events-none absolute -top-6 -left-14 w-[min(54%,240px)] origin-top-left lg:w-[min(34vw,56svh)]">
                        <img src={sudut} alt="" className="ayun origin-top-left" />
                    </motion.div>
                    <motion.div style={{ scale: mekar }} className="pointer-events-none absolute -top-6 -right-14 hidden w-[min(34vw,56svh)] origin-top-right lg:block">
                        <div className="-scale-x-100"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                    </motion.div>

                    <motion.div style={{ "--bingkai": bingkai }} className="foto-lengkung">
                        <img src={shared.pembuka.foto} alt={shared.pembuka.alt} />
                        <motion.div style={{ opacity: gelap }} className="absolute inset-0 bg-linear-to-b from-[#0f170d]/75 via-transparent via-50% to-[#0f170d]/80" />
                    </motion.div>

                    <TepiLengkung>
                        <motion.div style={{ opacity: isi }} className="absolute -inset-2.5 rounded-t-full border-2 border-gold" />
                        {buket.map((item) => (
                            <motion.div key={item.gaya} style={{ scale: mekar }} className={`absolute ${item.gaya}`}>
                                <div className={item.putar}><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                            </motion.div>
                        ))}
                    </TepiLengkung>
                    <motion.div style={{ y: naikBunga }} className="pointer-events-none absolute inset-x-0 -bottom-[2cqh] hidden h-[20cqh] lg:block"><ImageRow src={rangkaian} className="h-full" /></motion.div>

                    {/* Nama besar di atas foto, ditulis dari kiri ke kanan setelah cover hilang */}
                    {!reducedMotion && (
                        <motion.div style={{ opacity: judulBesar, y: naikJudul }} className="absolute inset-0 font-playfair text-[25cqw] leading-none text-white italic lg:text-[min(11.5cqw,24cqh)]">
                            {[
                                { teks: wanita.panggilan, gaya: "top-[8cqh] left-[6cqw] lg:top-[24cqh] lg:left-[4cqw]", delay: 1.5 },
                                { teks: pria.panggilan, gaya: "top-[calc(8cqh+25cqw)] right-[6cqw] lg:top-[48cqh] lg:right-[4cqw]", delay: 2.1 }
                            ].map((item, index) => (
                                <motion.p
                                    key={item.teks}
                                    className={`absolute whitespace-nowrap [text-shadow:0_4px_30px_#0008] ${item.gaya}`}
                                    initial={{ clipPath: "inset(-20% 105% -30% -5%)" }}
                                    animate={{ clipPath: "inset(-20% -8% -30% -5%)" }}
                                    transition={{ duration: 1.3, delay: item.delay, ease: "easeInOut" }}
                                >
                                    {index === 1 && <span className="mr-[0.12em] font-vibes text-[0.75em] text-gold not-italic">&amp;</span>}{item.teks}
                                </motion.p>
                            ))}
                            <motion.div
                                className="absolute inset-x-0 bottom-[6cqh] text-lg leading-snug lg:text-2xl"
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 3 }}
                            >
                                <p>{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
                                <p className="apung mt-4 font-poppins text-sm not-italic">Geser ke bawah</p>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* Nama dan tanggal di bawah lengkungan */}
                    <motion.div style={{ opacity: isi, y: naikIsi }} className="absolute inset-x-0 top-[62cqh] px-4">
                        <h2 className="py-1 font-playfair text-[clamp(2rem,10vw,2.75rem)] leading-tight whitespace-nowrap italic text-mawar lg:text-5xl">{pasangan}</h2>
                        <p className="font-playfair text-lg">{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
                        <p className="mt-1 text-sm font-semibold text-mawar">{shared.hashtag}</p>
                        <a href={getCalendarUrl(acaraUtama, pasangan)} target="_blank" rel="noopener noreferrer" className={`mt-4 ${tombol}`}>Simpan ke kalender</a>
                    </motion.div>

                    <motion.div style={{ opacity: mekar }} className="pointer-events-none absolute inset-0">
                        <Butterfly color={hijau ? "#f3f1e3" : "#e8a0b4"} edge={hijau ? "#4d6a39" : "#a3486a"} size={54} x={["8%", "76%", "60%"]} y={["62%", "10%", "58%"]} />
                        <Butterfly color="#ecd3a2" edge="#a5823f" size={40} x={["84%", "14%", "6%"]} y={["54%", "6%", "40%"]} duration={12} />
                    </motion.div>
                </div>
            </section>
        </>
    );
}

// Satu tanaman yang tumbuh dari bawah saat undangan di-scroll
function Tanaman({ item, maju }) {
    const scale = useTransform(maju, [item.mulai, item.mulai + 0.14], [0, 1]);

    return (
        <>
            <motion.div style={{ scale, left: `${item.kiri}%`, height: `${item.tinggi}svh` }} className="absolute bottom-[5svh] origin-bottom -translate-x-1/2">
                <img src={ranting} alt="" className="ayun h-full w-auto max-w-none origin-bottom" style={{ animationDelay: `${item.kiri * -0.13}s` }} />
                <img src={item.bunga} alt="" className="absolute -top-[4svh] left-1/2 w-[9svh] max-w-none -translate-x-1/2" />
            </motion.div>
        </>
    );
}

// Pemandangan panel laptop: foto berganti mengikuti bagian yang dibaca, dan taman tumbuh sampai akhir undangan
function Taman({ active }) {
    const { scrollYProgress } = useScroll();
    const { foto } = menu.find((item) => item.id === active);

    return (
        <>
            <AnimatePresence initial={false}>
                <motion.img
                    key={foto.foto}
                    src={foto.foto}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                    style={{ objectPosition: foto.posisi }}
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-linear-to-r from-[#121b0e]/85 via-[#121b0e]/35 to-[#121b0e]/10" />

            <div className="absolute top-[10svh] left-[6cqw]">
                <p className="font-playfair text-[min(11cqw,13svh)] leading-[0.95] italic">{wanita.panggilan}<br /><span className="font-vibes text-[0.8em] text-gold not-italic">&amp;</span> {pria.panggilan}</p>
                <p className="mt-5 font-playfair text-2xl">{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
            </div>

            {tanaman.map((item) => <Tanaman key={item.kiri} item={item} maju={scrollYProgress} />)}
            <ImageRow src={rangkaian} className="absolute inset-x-0 -bottom-[3svh] h-[17svh]" />
            <Butterfly color="#f3f1e3" edge="#4d6a39" size={50} x={["20%", "78%", "48%"]} y={["60%", "20%", "52%"]} />
            <Butterfly color="#ecd3a2" edge="#a5823f" size={38} x={["86%", "40%", "64%"]} y={["48%", "62%", "24%"]} duration={12} />
        </>
    );
}

// Panel kiri di laptop
function Panel() {
    return (
        <>
            <DesktopPanel
                menu={menu}
                scene={Taman}
                className="bg-[#1d2a17] font-poppins text-white"
                navClass="top-[calc(10svh+1.9*min(11cqw,13svh)+5rem)] left-[6cqw] flex-col items-start"
                buttonClass="py-[0.6svh] text-left font-playfair text-xl [text-shadow:0_1px_8px_#000]"
                activeClass="translate-x-3 text-gold italic"
            />
        </>
    );
}

// Foto mempelai dalam lengkungan. Kalau foto belum ada, tampil inisial di atas bunga
function Mempelai({ orang, bunga, cermin, from }) {
    return (
        <>
            <Reveal from={from} className="text-center">
                <div className="relative mx-auto aspect-[300/428] w-44">
                    <div className="size-full overflow-hidden rounded-t-full bg-blush">
                        {orang.foto
                            ? <img src={orang.foto} alt={orang.nama} className={`size-full object-cover ${cermin ? "-scale-x-100" : ""}`} style={{ objectPosition: orang.posisi }} />
                            : (
                                <div className="relative grid size-full place-items-center">
                                    <img src={bunga} alt="" className="putar w-[92%]" />
                                    <span className="absolute grid size-20 place-items-center rounded-full bg-susu/95 font-playfair text-4xl italic text-mawar">{orang.panggilan[0]}</span>
                                </div>
                            )}
                    </div>
                    <GarisLengkung className="-inset-x-2.5 -top-2.5 h-[calc(100%+1.25rem)]! w-[calc(100%+1.25rem)]!" />
                </div>
                <h3 className="mt-9 font-playfair text-2xl leading-snug italic text-mawar">{orang.nama}</h3>
                <p className="mx-auto mt-2 max-w-64 text-sm">{orang.orangTua}</p>
            </Reveal>
        </>
    );
}

export default function VersiWanita() {
    const [searchParams] = useSearchParams();

    return (
        <>
            <InvitationLayout
                title={`Undangan Pernikahan ${pasangan}`}
                cover={Cover}
                music={lagu}
                outerClass={`bg-susu ${hijau ? "hijau-wanita" : ""}`}
                className="font-poppins text-[15px] leading-relaxed lining-nums text-kopi"
                musicClass="rounded-full bg-kopi text-susu"
                opening={Pembuka}
                panel={Panel}
                particles={hijau ? "daun" : "kelopak"}
                burstColors={hijau ? ["#b7c9a3", "#c9a66b", "#f3f1e3"] : ["#e8a0b4", "#c9a66b", "#f3c6d2"]}
            >
                <LatarCatAir className="fixed inset-0 -z-10" />
                <div className="relative">
                <Ombak warna={ombak} className="-mt-16 lg:mt-0" />

                {/* Salam dan kutipan */}
                <section className="bg-blush/70 px-8 py-16 text-center">
                    <Reveal>
                        <p className="font-playfair text-xl leading-snug">{shared.salam}</p>
                        <p className="mt-5">{versiA.pembuka}</p>
                    </Reveal>
                    <Reveal from="zoom">
                        <img src={rangkaian} alt="" className="mx-auto mt-2 mb-4 w-72" />
                        <p>{versiA.kutipan}</p>
                        <p className="mt-4 font-semibold">{versiA.sumber}</p>
                    </Reveal>
                </section>

                {/* Mempelai */}
                <section id="mempelai" className="relative overflow-hidden px-8 py-20">
                    <div className="absolute -top-8 -right-12 w-56 rotate-90"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                    <div className="absolute -bottom-8 -left-12 w-56 -rotate-90"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                    {/* Ranting daun di tepi kiri dan kanan */}
                    <img src={ranting} alt="" className="ayun absolute top-[24%] -left-6 w-20 origin-top opacity-90" />
                    <img src={ranting} alt="" className="ayun absolute top-[58%] -right-6 w-20 origin-top -scale-x-100 opacity-90" />
                    <div className="relative pb-40">
                        {/* Foto wanita dicerminkan supaya hadapnya berlawanan dengan pria */}
                        <Mempelai orang={wanita} bunga={bunga1} from="kiri" cermin />
                        <p className="my-8 text-center font-vibes text-5xl text-gold">&amp;</p>
                        <Mempelai orang={pria} bunga={bunga2} from="kanan" />
                    </div>
                </section>

                {/* Acara */}
                <section id="acara" className="relative -mt-24 rounded-t-[50%_6rem] bg-blush/70 px-6 pt-28 pb-16">
                    <Reveal>
                        <h2 className={judul}>Simpan tanggalnya</h2>
                        <Countdown
                            target={acaraUtama.mulai}
                            className="mt-8 gap-2 text-center"
                            boxClass="rounded-2xl border border-gold/60 bg-susu py-3"
                            numberClass="font-playfair text-2xl lining-nums text-mawar"
                            labelClass="text-sm"
                        />
                    </Reveal>
                    {versiA.acara.map((acara, index) => (
                        <Reveal key={acara.nama} from={index ? "kanan" : "kiri"} className="relative mt-12 rounded-t-full rounded-b-3xl border border-gold bg-susu/90 px-6 pt-20 pb-9 text-center">
                            <img src={index ? bunga2 : bunga1} alt="" className="napas absolute -top-7 left-1/2 w-24 -translate-x-1/2" />
                            <h3 className="font-playfair text-3xl italic text-mawar">{acara.nama}</h3>
                            <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                                <span className="border-y border-gold py-2">{acara.hari}</span>
                                <span className="font-playfair text-5xl leading-none text-mawar">{acara.tanggal}</span>
                                <span className="border-y border-gold py-2">{acara.bulan}</span>
                            </div>
                            <p className="mt-4">{acara.jam}</p>
                            <p className="mt-4 font-semibold">{acara.tempat}</p>
                            <p>{acara.alamat}</p>
                            <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
                                <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={tombol}>Lihat lokasi</a>
                                <a href={getCalendarUrl(acara, pasangan)} target="_blank" rel="noopener noreferrer" className="py-3 underline underline-offset-4">Simpan ke kalender</a>
                            </div>
                        </Reveal>
                    ))}
                </section>

                {/* Galeri */}
                <Ombak warna={ombak} className="rotate-180" />
                <section id="galeri" className="px-5 py-16">
                    <h2 className={judul}>Our Moments</h2>
                    <p className="mt-2 text-center">Lempar fotonya ke samping, atau ketuk untuk memperbesar.</p>
                    <Reveal from="zoom">
                        <PhotoStack
                            photos={shared.galeri}
                            photoClass="rounded-lg bg-white p-2.5 pb-10 shadow-xl"
                            buttonClass="rounded-full border border-gold bg-susu text-mawar transition-colors hover:bg-dusty"
                        />
                    </Reveal>
                </section>

                {/* Cerita */}
                {shared.cerita.length > 0 && (
                    <section className="px-7 pb-20">
                        <h2 className={judul}>Kisah kami</h2>
                        <ol className="mt-10">
                            {shared.cerita.map((cerita, index) => (
                                <li key={cerita.tahun} className={`flex items-center gap-5 py-4 ${index % 2 ? "flex-row-reverse text-right" : ""}`}>
                                    <Reveal from="zoom" className="relative grid w-28 shrink-0 place-items-center">
                                        <img src={[bunga1, bunga2, bunga3][index % 3]} alt="" className="putar" />
                                        <span className="absolute rounded-full bg-susu/95 px-3 font-playfair text-xl">{cerita.tahun}</span>
                                    </Reveal>
                                    <Reveal from={index % 2 ? "kiri" : "kanan"}>
                                        <h3 className="font-playfair text-2xl text-mawar">{cerita.judul}</h3>
                                        <p className="mt-1">{cerita.isi}</p>
                                    </Reveal>
                                </li>
                            ))}
                        </ol>
                    </section>
                )}

                {/* RSVP */}
                <section id="kehadiran" className="bg-blush/70 px-6 py-16">
                    <h2 className={`mb-8 ${judul}`}>Konfirmasi kehadiran</h2>
                    <Reveal className="rounded-3xl border border-gold bg-susu/90 p-6">
                        <RsvpForm
                            simpanKe={sheetUrl ? "wanita" : ""}
                            kartu={kartu}
                            inputClass="w-full rounded-xl border border-gold bg-white px-4 py-3"
                            buttonClass={tombol}
                            pilihanClass="rounded-xl border border-gold bg-white has-checked:bg-dusty has-checked:font-semibold"
                        />
                    </Reveal>
                </section>

                {/* Love gift */}
                <section id="kado" className="px-6 py-16 text-center">
                    <h2 className={judul}>Love Gift</h2>
                    <p className="mx-auto mt-3 max-w-80">Doa Anda sudah lebih dari cukup. Bila ingin mengirim tanda kasih, bisa lewat sini.</p>
                    <Envelope
                        rekening={versiA.rekening}
                        alamatKado={shared.alamatKado}
                        warna={hijau ? { badan: "#d3dfc4", tutup: "#b7c9a3", garis: "#c9a66b" } : { badan: "#f3c6d2", tutup: "#e8a0b4", garis: "#c9a66b" }}
                        cardClass="rounded-t-2xl border border-gold bg-white"
                        numberClass="font-playfair text-mawar"
                        buttonClass={tombol}
                    />
                </section>

                {/* Ucapan */}
                <section id="ucapan" className="rounded-t-[50%_6rem] bg-blush/70 px-6 pt-24 pb-16">
                    <h2 className={`mb-8 ${judul}`}>Ucapan dan doa</h2>
                    <WishForm
                        simpanKe={sheetUrl ? "wanita" : ""}
                        ucapan={shared.ucapan}
                        namaAwal={searchParams.get("to")?.trim().slice(0, 60)}
                        tanyaKehadiran={false}
                        inputClass="w-full rounded-xl border border-gold bg-white px-4 py-3"
                        buttonClass={tombol}
                        itemClass="rounded-2xl bg-susu/90 px-5 py-4"
                    />
                </section>

                {/* Penutup */}
                <footer className="relative overflow-hidden px-8 pt-20 pb-64 text-center">
                    <img src={bukit} alt="" className="absolute bottom-0 left-[-20%] w-[140%] max-w-none opacity-70" />
                    <img src={rangkaian} alt="" className="absolute bottom-2 left-[-10%] w-[120%] max-w-none" />
                    <Reveal className="relative">
                        <p>{shared.penutup}</p>
                        <p className="mt-6 font-playfair text-lg">{shared.salamPenutup}</p>
                        <p className="mt-10">Kami yang berbahagia,</p>
                        <p className="mt-2 font-playfair text-[clamp(2rem,10vw,2.75rem)] leading-tight whitespace-nowrap italic text-mawar">{pasangan}</p>
                        <p className="mt-2">beserta keluarga besar</p>
                    </Reveal>
                    <Reveal className="relative mt-12">
                        <p>Bagikan momen bahagia kami dengan</p>
                        <p className="mt-1 font-playfair text-xl text-mawar break-all">{shared.hashtag}</p>
                        <CopyButton text={shared.hashtag} label="Salin hashtag" className={`mt-4 ${tombol}`} />
                    </Reveal>
                </footer>
                </div>
            </InvitationLayout>
        </>
    );
}
