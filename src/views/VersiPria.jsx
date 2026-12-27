import { motion } from "motion/react";
import { useSearchParams } from "react-router";
import kelapaAsli from "../assets/adat/kelapa.webp";
import kelapaHijau from "../assets/pria/kelapa-hijau.webp";
import rumahAsli from "../assets/adat/rumah.webp";
import rumahHijau from "../assets/pria/rumah-hijau.webp";
import bungaAsli from "../assets/pria/bunga.webp";
import bungaHijau from "../assets/pria/bunga-hijau.webp";
import gunungAsli from "../assets/pria/gunung.webp";
import gunungHijau from "../assets/pria/gunung-hijau.webp";
import fotoCover from "../assets/pasangan/berdua-2.webp";
import fotoSelingan from "../assets/pasangan/berdua-1.webp";
import lagu from "../assets/musik/contoh.wav";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import Envelope from "../components/Envelope";
import InvitationLayout from "../components/InvitationLayout";
import PhotoGallery from "../components/PhotoGallery";
import Reveal from "../components/Reveal";
import RsvpForm from "../components/RsvpForm";
import { GuestCard, Layer, Parallax } from "../components/Scene";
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

// Tema hijau (Garden Green) dipakai kalau link berisi ?tema=hijau
const hijau = new URLSearchParams(window.location.search).get("tema") === "hijau";
const kelapa = hijau ? kelapaHijau : kelapaAsli;
const rumah = hijau ? rumahHijau : rumahAsli;
const bunga = hijau ? bungaHijau : bungaAsli;
const gunung = hijau ? gunungHijau : gunungAsli;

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

// Cahaya emas dan merah yang bergeser pelan di belakang bagian gelap
function Cahaya() {
    return (
        <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="cat-air absolute -top-1/4 -left-1/2 size-[130%] rounded-full opacity-40" style={{ background: "radial-gradient(circle, #d4af37 0%, transparent 60%)" }} />
                <div className="cat-air absolute -right-1/2 -bottom-1/4 size-[130%] rounded-full opacity-50" style={{ background: "radial-gradient(circle, var(--merah, #b3261e) 0%, transparent 60%)", animationDelay: "-8s" }} />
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

// Cover: dua daun pintu songket hitam yang terbuka ke samping
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-x-hidden overflow-y-auto [scrollbar-width:none] font-lora text-krem"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1, delay: 1.8 }}
            >
                {["left", "right"].map((side) => (
                    <motion.div
                        key={side}
                        className={`absolute inset-y-0 w-1/2 overflow-hidden border-songket/30 bg-tanah ${side === "left" ? "left-0 border-r" : "right-0 border-l"}`}
                        exit={{ x: side === "left" ? "-101%" : "101%" }}
                        transition={{ duration: 1.4, delay: 0.35, ease: [0.7, 0, 0.2, 1] }}
                    >
                        <img
                            src={fotoCover}
                            alt=""
                            className={`absolute top-[24%] h-[76%] w-[200%] max-w-none object-cover object-[50%_10%] ${side === "left" ? "left-0" : "right-0"}`}
                        />
                        <div className="absolute inset-0 bg-linear-to-b from-tanah from-25% via-tanah/10 via-45% to-tanah" />
                        <SongketLengkung className="absolute inset-x-0 top-0 text-songket" />
                        <SongketLengkung className="absolute inset-x-0 bottom-0 text-songket" flip />
                    </motion.div>
                ))}

                <motion.div
                    className="relative flex min-h-full flex-col items-center justify-between gap-10 px-7 pt-24 pb-24 text-center"
                    exit={{ opacity: 0, scale: 1.06 }}
                    transition={{ duration: 0.5 }}
                >
                    <KupuKupu />
                    <span className="sr-only">Foto {pria.panggilan} dan {wanita.panggilan}</span>
                    {/* Nama di atas, menimpa foto */}
                    <Layer from={{ y: -30, opacity: 0 }} delay={0.3} className="relative">
                        <SiluetRumah className="mx-auto w-24" />
                        <p className="mt-2 font-cormorant text-2xl italic [text-shadow:0_2px_10px_#000]">The Wedding of</p>
                        <h1 className="mt-1 font-cinzel text-[clamp(2rem,10vw,2.6rem)] leading-tight font-bold [filter:drop-shadow(0_2px_8px_#000)]"><span className="kilau">{pasangan}</span></h1>
                    </Layer>
                    {/* Nama tamu di bawah */}
                    <Layer from={{ y: 30, opacity: 0 }} delay={0.6} className="relative w-full max-w-80">
                        <GuestCard
                            guestName={guestName}
                            handleOpen={handleOpen}
                            sapaan="Kepada Yth. Bapak/Ibu/Saudara/i"
                            className="[text-shadow:0_2px_10px_#000]"
                            nameClass="font-cormorant text-3xl leading-tight text-[#f3d77c]"
                            buttonClass={tombol}
                        />
                    </Layer>
                </motion.div>
            </motion.div>
        </>
    );
}

// Adegan pembuka: matahari, gunung, rumah gadang, kelapa, dan bunga muncul bergantian
function Pembuka() {
    return (
        <>
            <section className="relative h-svh min-h-[620px] overflow-hidden bg-linear-to-b from-arang via-minang via-50% to-senja to-75% text-center">
                <Parallax depth={240} className="absolute inset-x-0 bottom-[36%]">
                    <Layer from={{ y: 240, opacity: 0 }} delay={0.5} duration={2.4} className="mx-auto size-[min(15rem,28svh)] rounded-full bg-[#f6cf6b] shadow-[0_0_110px_45px_#e6a23c88]" />
                </Parallax>
                <Parallax depth={200} className="absolute bottom-[10%] left-[-20%] w-[140%]">
                    <Layer from={{ y: 200, opacity: 0 }} delay={0.9}><img src={gunung} alt="" className="w-full" /></Layer>
                </Parallax>
                <div className="absolute inset-x-0 bottom-0 h-[24%] bg-linear-to-t from-tanah via-tanah to-transparent" />
                <Parallax depth={110} className="absolute inset-x-[3%] bottom-[15%]">
                    <Layer from={{ y: 220, scale: 0.85, opacity: 0 }} delay={1.5}><img src={rumah} alt="Ilustrasi rumah gadang" className="w-full" /></Layer>
                </Parallax>
                {["kiri", "kanan"].map((sisi) => (
                    <Layer
                        key={sisi}
                        from={{ x: sisi === "kiri" ? -220 : 220, rotate: sisi === "kiri" ? -25 : 25 }}
                        delay={sisi === "kiri" ? 2 : 2.2}
                        className={`absolute bottom-[4%] h-[54%] ${sisi === "kiri" ? "-left-[26%]" : "-right-[26%]"}`}
                    >
                        <div className={`h-full ${sisi === "kanan" ? "-scale-x-100" : ""}`}>
                            <img src={kelapa} alt="" className="ayun h-full max-w-none origin-bottom" />
                        </div>
                    </Layer>
                ))}
                <Layer from={{ y: "105%" }} delay={2.6} className="absolute -bottom-1 left-[-15%] w-[130%]">
                    <img src={bunga} alt="" className="w-full" />
                </Layer>

                <Parallax depth={300} className="absolute inset-x-0 top-[13%]">
                    <Layer from={{ y: 30, opacity: 0 }} delay={3.3}>
                        <h2 className="mt-1 font-cinzel text-[clamp(2rem,10.5vw,3.1rem)] leading-tight font-bold"><span className="kilau">{pasangan}</span></h2>
                    </Layer>
                    <Layer from={{ y: 30, opacity: 0 }} delay={3.6}>
                        <Ornamen className="text-[#f3d77c]" />
                        <p className="mt-1 font-cormorant text-2xl [text-shadow:0_2px_8px_#000]">{acaraUtama.hari}, {acaraUtama.tanggal} {acaraUtama.bulan}</p>
                        {/* Hashtag diberi bayangan gelap supaya tetap terbaca di atas matahari */}
                        <p className="mt-2 font-cormorant text-xl font-bold italic text-krem [text-shadow:0_1px_4px_#000,0_0_14px_#000]">{shared.hashtag}</p>
                    </Layer>
                </Parallax>

                <Layer from={{ y: "-100%" }} delay={1.2} className="absolute inset-x-0 top-0">
                    <SongketLengkung className="text-songket" />
                </Layer>
                <KupuKupu />
            </section>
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
                particles={hijau ? "daun" : "kelopakEmas"}
                burstColors={hijau ? ["#d4af37", "#f3d77c", "#9fb68a"] : ["#d4af37", "#f3d77c", "#b3261e"]}
            >
                {/* Bentuk kubah untuk bingkai foto mempelai */}
                <KubahClip />

                <Pembuka />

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
                <section className="relative bg-krem text-center text-tanah">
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
                <section className="relative overflow-hidden bg-linear-to-b from-tanah via-minang to-tanah px-6 pt-10 pb-20 text-center">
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
                <section className="relative overflow-hidden bg-tanah px-5 py-28">
                    <Cahaya />
                    <TepiBunga />
                    <h2 className={`relative ${judul} text-songket`}>Our Moments</h2>
                    <Ornamen className="relative text-songket" />
                    <p className="relative mt-2 mb-8 text-center">Ketuk foto untuk memperbesar.</p>
                    <div className="relative">
                        <PhotoGallery photos={shared.galeri} photoClass="border border-songket/70" />
                    </div>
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
                <section className="relative overflow-hidden bg-minang px-6 py-28">
                    <TepiBunga />
                    <h2 className={`relative ${judul} text-[#f3d77c]`}>Konfirmasi kehadiran</h2>
                    <Ornamen className="relative mb-8 text-[#f3d77c]" />
                    <Reveal className="relative border border-songket bg-krem p-6 text-tanah">
                        <RsvpForm
                            simpanKe={sheetUrl ? "pria" : ""}
                            inputClass="w-full border border-minang/60 bg-white px-4 py-3"
                            buttonClass={tombol}
                            pilihanClass="border border-minang/60 bg-white has-checked:bg-minang has-checked:text-krem"
                        />
                    </Reveal>
                </section>

                {/* Love gift */}
                <section className="relative overflow-hidden bg-arang px-6 py-20 text-center">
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
                <section className="bg-krem text-tanah">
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
                <footer className="relative overflow-hidden bg-tanah px-8 pt-24 pb-28 text-center">
                    <img src={fotoCover} alt="" className="ken-burns absolute inset-0 size-full object-cover object-[50%_15%]" />
                    <div className="absolute inset-0 bg-linear-to-b from-tanah via-tanah/75 to-tanah/90" />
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
            </InvitationLayout>
        </>
    );
}
