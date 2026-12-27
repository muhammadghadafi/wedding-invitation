import { motion } from "motion/react";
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
import Envelope from "../components/Envelope";
import InvitationLayout from "../components/InvitationLayout";
import Ombak from "../components/Ombak";
import PhotoGallery from "../components/PhotoGallery";
import PhotoSlideshow from "../components/PhotoSlideshow";
import Reveal from "../components/Reveal";
import RsvpForm from "../components/RsvpForm";
import { GuestCard, Layer, Parallax } from "../components/Scene";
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
    { warna: hijau ? "#b7c9a3" : "#e8a0b4", gaya: "-left-1/3 top-[-10%] size-[90vmax] max-h-[700px] max-w-[700px]", jeda: "0s" },
    { warna: hijau ? "#ece6c6" : "#f6d7a8", gaya: "-right-1/3 top-[35%] size-[80vmax] max-h-[620px] max-w-[620px]", jeda: "-6s" },
    { warna: hijau ? "#8fa97a" : "#d98aa3", gaya: "-left-1/4 bottom-[-15%] size-[85vmax] max-h-[660px] max-w-[660px]", jeda: "-11s" }
];
const lengkung = "M8 420V150A142 142 0 0 1 292 150V420Z";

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

// Cover: foto berdua dalam lengkungan, bunga di dua sudut menyingkir saat dibuka
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-x-hidden overflow-y-auto [scrollbar-width:none] font-poppins text-kopi"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
            >
                <LatarCatAir className="fixed inset-0 mx-auto max-w-[480px]" />
                {/* Bunga sudut: ukurannya ikut lebar undangan, posisinya di belakang kartu */}
                <div className="pointer-events-none fixed inset-0 mx-auto max-w-[480px] overflow-hidden">
                {[
                    { sisi: "-top-6 -right-14 w-[min(58%,260px)]", putar: "rotate-90", keluar: { x: "90%", y: "-90%" } },
                    { sisi: "-bottom-6 -left-14 w-[min(58%,260px)]", putar: "-rotate-90", keluar: { x: "-90%", y: "90%" } }
                ].map((item) => (
                    <motion.div
                        key={item.sisi}
                        className={`absolute ${item.sisi}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={item.keluar}
                        transition={{ duration: 1.3, ease: [0.5, 0, 0.2, 1] }}
                    >
                        <div className={item.putar}><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                    </motion.div>
                ))}
                {/* Bunga di bagian bawah: dua rangkaian dan satu buket di kanan supaya ramai */}
                <motion.div
                    className="absolute inset-x-0 bottom-0 h-[30%]"
                    initial={{ y: "60%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 1.3, ease: [0.5, 0, 0.2, 1] }}
                >
                    <img src={rangkaian} alt="" className="absolute bottom-[14%] left-[-20%] w-[110%] max-w-none -scale-x-100 opacity-80" />
                    <img src={rangkaian} alt="" className="absolute -bottom-[6%] left-[-12%] w-[124%] max-w-none" />
                    <div className="absolute -right-14 -bottom-6 w-[min(58%,260px)] rotate-180"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                </motion.div>
                </div>

                <motion.div
                    className="relative z-10 flex min-h-full flex-col items-center justify-center-safe px-8 py-10 text-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <motion.div
                        className="w-full max-w-80 rounded-t-full rounded-b-3xl border border-gold bg-susu/95 p-2.5 pb-7 outline-1 outline-offset-4 outline-gold/50"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2 }}
                    >
                        <div className="h-[min(36svh,320px)] overflow-hidden rounded-t-full">
                            {/* Foto duduk berdua: kepala di tengah, jadi tidak terpotong lengkungan */}
                            <img src={shared.pembuka[1].foto} alt={shared.pembuka[1].alt} className="ken-burns size-full object-cover object-[50%_25%]" />
                        </div>
                        <p className="mt-4 font-playfair text-sm tracking-[0.2em] uppercase">The Wedding of</p>
                        <h1 className="mt-1 font-playfair text-[clamp(2rem,10vw,2.75rem)] leading-tight whitespace-nowrap italic text-mawar">{wanita.panggilan} <span className="font-vibes text-gold not-italic">&amp;</span> {pria.panggilan}</h1>
                        <GuestCard
                            guestName={guestName}
                            handleOpen={handleOpen}
                            sapaan="Kepada Yth. Bapak/Ibu/Saudara/i"
                            className="mt-3 px-3 text-sm"
                            nameClass="font-playfair text-xl"
                            buttonClass={tombol}
                        />
                    </motion.div>
                </motion.div>
            </motion.div>
        </>
    );
}

// Adegan pembuka: foto di dalam lengkungan, buket bunga di bawah bingkai dan di pojok kiri atas layar
function Pembuka() {
    // Buket utuh (bunga, tangkai, dan daun) supaya tidak terlihat seperti bunga yang ditempel
    const buket = [
        { gaya: "-bottom-[16%] -left-[40%] w-[72%]", putar: "-rotate-90", delay: 1.3 },
        // Kanan = cerminan buket kiri supaya simetris
        { gaya: "-bottom-[16%] -right-[40%] w-[72%]", putar: "rotate-90 -scale-x-100", delay: 1.3 }
    ];

    return (
        <>
            <section className="relative flex min-h-svh flex-col items-center justify-center-safe overflow-hidden pt-14 pb-24 text-center">
                <Parallax depth={120} className="absolute inset-x-[-20%] bottom-0">
                    <Layer from={{ y: 200, opacity: 0 }} delay={0.4}>
                        <img src={bukit} alt="" className="w-full opacity-70" />
                    </Layer>
                </Parallax>

                {/* Buket di pojok kiri atas layar, jauh dari muka di foto */}
                <Layer from={{ x: "-60%", y: "-60%", opacity: 0 }} delay={1.8} className="pointer-events-none absolute -top-6 -left-14 w-[min(54%,240px)]">
                    <img src={sudut} alt="" className="ayun origin-top-left" />
                </Layer>

                <Parallax depth={60} className="relative aspect-[300/428] h-[42svh] max-h-[400px] min-h-[260px]">
                    <Layer from={{ scale: 0.8, opacity: 0 }} delay={0.6} className="size-full overflow-hidden rounded-t-full bg-blush">
                        <PhotoSlideshow photos={shared.pembuka} />
                    </Layer>
                    <GarisLengkung delay={1} className="-inset-x-3 -top-3 h-[calc(100%+1.5rem)]! w-[calc(100%+1.5rem)]!" />
                    {buket.map((item) => (
                        <motion.div
                            key={item.gaya}
                            className={`pointer-events-none absolute ${item.gaya}`}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 60, damping: 14, delay: item.delay }}
                        >
                            <div className={item.putar}><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                        </motion.div>
                    ))}
                </Parallax>

                <div className="relative mt-12 w-full">
                    <motion.h2
                        className="px-2 py-2 font-playfair text-[clamp(2rem,10vw,2.75rem)] leading-tight whitespace-nowrap italic text-mawar"
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 1.8, delay: 1.2, ease: "easeInOut" }}
                    >
                        {pasangan}
                    </motion.h2>
                    <Layer from={{ y: 25, opacity: 0 }} delay={2.2} duration={1}>
                        <p className="font-playfair text-lg">{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
                        <p className="mt-1 text-sm font-semibold text-mawar">{shared.hashtag}</p>
                        <a href={getCalendarUrl(acaraUtama, pasangan)} target="_blank" rel="noopener noreferrer" className={`mt-5 ${tombol}`}>Simpan ke kalender</a>
                    </Layer>
                </div>

                <Butterfly color={hijau ? "#f3f1e3" : "#e8a0b4"} edge={hijau ? "#4d6a39" : "#a3486a"} size={54} x={["8%", "76%", "60%"]} y={["62%", "10%", "58%"]} delay={3} />
                <Butterfly color="#ecd3a2" edge="#a5823f" size={40} x={["84%", "14%", "6%"]} y={["54%", "6%", "40%"]} duration={12} delay={3.6} />
            </section>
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
                particles={hijau ? "daun" : "kelopak"}
                burstColors={hijau ? ["#b7c9a3", "#c9a66b", "#f3f1e3"] : ["#e8a0b4", "#c9a66b", "#f3c6d2"]}
            >
                <LatarCatAir className="fixed inset-0 mx-auto max-w-[480px]" />
                <div className="relative">
                <Pembuka />
                <Ombak warna={ombak} className="-mt-16" />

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
                <section className="relative overflow-hidden px-8 py-20">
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
                <section className="relative -mt-24 rounded-t-[50%_6rem] bg-blush/70 px-6 pt-28 pb-16">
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
                <section className="px-5 py-16">
                    <h2 className={judul}>Our Moments</h2>
                    <p className="mt-2 mb-8 text-center">Ketuk foto untuk memperbesar.</p>
                    <PhotoGallery photos={shared.galeri} photoClass="rounded-2xl" />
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
                <section className="bg-blush/70 px-6 py-16">
                    <h2 className={`mb-8 ${judul}`}>Konfirmasi kehadiran</h2>
                    <Reveal className="rounded-3xl border border-gold bg-susu/90 p-6">
                        <RsvpForm
                            simpanKe={sheetUrl ? "wanita" : ""}
                            inputClass="w-full rounded-xl border border-gold bg-white px-4 py-3"
                            buttonClass={tombol}
                            pilihanClass="rounded-xl border border-gold bg-white has-checked:bg-dusty has-checked:font-semibold"
                        />
                    </Reveal>
                </section>

                {/* Love gift */}
                <section className="px-6 py-16 text-center">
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
                <section className="rounded-t-[50%_6rem] bg-blush/70 px-6 pt-24 pb-16">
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
