import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import buket from "../assets/foto/buket.jpg";
import cincin from "../assets/foto/cincin.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import pantai from "../assets/foto/pantai.jpg";
import senja from "../assets/foto/senja.jpg";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import InvitationLayout from "../components/InvitationLayout";
import { Marquee, RisingText, ScrollText } from "../components/KineticText";
import PhotoSlideshow from "../components/PhotoSlideshow";
import Reveal from "../components/Reveal";
import WishForm from "../components/WishForm";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const galeri = [
    { foto: senja, alt: "Kedua mempelai berjalan bergandengan", posisi: "50% 80%" },
    { foto: buket, alt: "Buket bunga mempelai", posisi: "75% 50%" },
    { foto: cincin, alt: "Cincin pernikahan kedua mempelai", posisi: "32% 50%" }
];

const pembuka = [
    { foto: pantai, alt: "Kedua mempelai di tepi pantai", posisi: "50% 60%" },
    { foto: senja, alt: "Kedua mempelai berjalan bergandengan", posisi: "50% 90%" },
    { foto: buket, alt: "Buket bunga mempelai", posisi: "75% 50%" }
];

// Foto membesar dan berubah dari hitam putih ke berwarna saat di-scroll
function ExpandingPhoto() {
    const photoRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end end"] });
    const clipPath = useTransform(scrollYProgress, [0.25, 0.85], ["inset(22% 26% 22% 26%)", "inset(0% 0% 0% 0%)"]);
    const scale = useTransform(scrollYProgress, [0.25, 1], [1.5, 1]);
    const filter = useTransform(scrollYProgress, [0.7, 1], ["grayscale(1)", "grayscale(0)"]);

    return (
        <>
            <section ref={photoRef} className="h-[170svh]">
                <motion.div style={{ clipPath }} className="sticky top-0 h-svh overflow-hidden">
                    <motion.img src={pantai} alt="Kedua mempelai di tepi pantai" style={{ scale, filter }} className="size-full object-cover object-[50%_60%]" />
                </motion.div>
            </section>
        </>
    );
}

// Angka tanggal bergeser dari kiri dan kanan mengikuti scroll
function BigDate() {
    const dateRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: dateRef, offset: ["start end", "center center"] });
    const dariKiri = useTransform(scrollYProgress, [0, 1], ["-90%", "0%"]);
    const dariKanan = useTransform(scrollYProgress, [0, 1], ["90%", "0%"]);

    return (
        <>
            <h2 className="sr-only">{undangan.tanggal}</h2>
            <div ref={dateRef} className="huruf-lebar grid gap-[3cqw] text-[43cqw] tabular-nums" aria-hidden="true">
                {undangan.tanggalAngka.map((angka, index) => (
                    <motion.span key={index} style={{ x: index === 1 ? dariKanan : dariKiri }} className={index === 1 ? "text-right" : ""}>
                        {angka}
                    </motion.span>
                ))}
            </div>
        </>
    );
}

// Galeri bergeser ke samping saat di-scroll ke bawah
function SideGallery() {
    const galleryRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: galleryRef, offset: ["start start", "end end"] });
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6667%"]);

    return (
        <>
            <section ref={galleryRef} aria-label="Galeri foto" className="h-[280svh]">
                <div className="sticky top-0 h-svh overflow-hidden">
                    <motion.div style={{ x }} className="flex h-full w-[300%]">
                        {galeri.map((item, index) => (
                            <div key={item.alt} className="relative h-full w-1/3 overflow-hidden">
                                <img src={item.foto} alt={item.alt} style={{ objectPosition: item.posisi }} className="size-full object-cover grayscale" />
                                <span className="huruf-lebar absolute top-8 left-5 text-8xl text-white mix-blend-difference" aria-hidden="true">{index + 1}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </>
    );
}

// Cover: foto penuh yang terangkat ke atas
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden bg-black font-archivo text-white"
                exit={{ y: "-100%" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
                <motion.img
                    src={gandengan}
                    alt=""
                    className="absolute inset-0 size-full object-cover object-[58%_50%] grayscale"
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-linear-to-b from-black/55 via-transparent to-black/80" />
                <div className="@container relative h-full">
                    <div className="flex h-full flex-col justify-between p-6">
                        <h1 className="huruf-lebar pt-2 text-[21cqw]">
                            <RisingText text={pria.panggilan} delay={0.3} /><br />
                            <RisingText text="&" delay={0.6} /><br />
                            <RisingText text={wanita.panggilan} delay={0.8} />
                        </h1>
                        <div>
                            <p>Kepada Bapak/Ibu/Saudara/i</p>
                            <p className="mt-1 text-3xl font-bold tracking-tight break-words">{guestName}</p>
                            <button
                                type="button"
                                onClick={handleOpen}
                                className="mt-6 w-full cursor-pointer bg-white py-4 text-lg font-bold text-black transition-colors hover:bg-neutral-300"
                            >
                                Buka undangan
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
}

export default function Minimalis() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-neutral-200"
                className="bg-white font-archivo text-lg leading-relaxed text-black"
                musicClass="bg-white text-black"
            >
                {/* Pembuka: nama bertumpuk di atas foto */}
                <section className="@container relative h-svh min-h-[640px] overflow-hidden bg-black text-white">
                    <div className="absolute inset-0 grayscale">
                        <PhotoSlideshow photos={pembuka} />
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-black/25" />
                    <h2 className="huruf-lebar absolute inset-x-5 top-8 text-[25cqw]"><RisingText text={pria.panggilan} delay={0.7} /></h2>
                    <div className="absolute inset-x-5 bottom-8">
                        <p className="huruf-lebar text-[25cqw]"><RisingText text={wanita.panggilan} delay={1.1} /></p>
                        <p className="mt-6 border-t border-white pt-3">{undangan.tanggal}</p>
                    </div>
                </section>

                <Marquee text={`${pria.panggilan} & ${wanita.panggilan}`} className="huruf-lebar bg-black py-6 text-6xl leading-none! text-white" />

                {/* Kalimat menyala per kata */}
                <section className="px-5 py-28">
                    <ScrollText text={undangan.kalimat} className="text-3xl leading-tight font-bold tracking-tight" />
                </section>

                <ExpandingPhoto />

                {/* Mempelai */}
                <section className="px-5 pt-24 pb-24">
                    {[pria, wanita].map((orang, index) => (
                        <Reveal key={orang.nama} from={index ? "kanan" : "kiri"} className="border-t border-black pt-4 pb-14">
                            <h3 className="text-5xl leading-none font-extrabold tracking-tighter">{orang.nama}</h3>
                            <p className="mt-5 ml-auto max-w-60">{orang.orangTua}</p>
                        </Reveal>
                    ))}
                </section>

                {/* Tanggal dan hitung mundur */}
                <section className="@container overflow-hidden bg-black px-5 py-20 text-white">
                    <BigDate />
                    <Countdown
                        target={undangan.waktuMulai}
                        className="mt-16 border-t border-white pt-4"
                        numberClass="text-4xl font-bold tracking-tight"
                        labelClass="text-base text-neutral-300"
                    />
                </section>

                {/* Acara */}
                <section className="px-5 py-20">
                    {undangan.acara.map((acara) => (
                        <Reveal key={acara.nama} className="border-t border-black py-6">
                            <h3 className="text-4xl font-extrabold tracking-tighter">{acara.nama}</h3>
                            <div className="mt-6 grid grid-cols-[6rem_1fr] gap-y-3">
                                <span className="text-neutral-600">Waktu</span>
                                <span>{undangan.tanggal}<br />{acara.jam}</span>
                                <span className="text-neutral-600">Tempat</span>
                                <span>{acara.tempat}<br />{acara.alamat}</span>
                            </div>
                            <a
                                href={acara.maps}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-7 block bg-black py-4 text-center font-bold text-white transition-colors hover:bg-neutral-700"
                            >
                                Lihat lokasi
                            </a>
                        </Reveal>
                    ))}
                </section>

                {/* Cerita */}
                <section className="px-5 pb-20">
                    {undangan.cerita.map((cerita) => (
                        <div key={cerita.tahun} className="border-t border-black pt-5 pb-12">
                            <p className="huruf-lebar text-8xl"><RisingText text={cerita.tahun} inView /></p>
                            <Reveal className="mt-5">
                                <h3 className="text-2xl font-bold tracking-tight">{cerita.judul}</h3>
                                <p className="mt-1">{cerita.isi}</p>
                            </Reveal>
                        </div>
                    ))}
                </section>

                <SideGallery />

                {/* Tanda kasih */}
                <section className="px-5 pt-24">
                    <h2 className="mb-10 text-5xl leading-none font-extrabold tracking-tighter">Tanda kasih</h2>
                    {undangan.hadiah.map((hadiah) => (
                        <Reveal key={hadiah.bank} className="border-t border-black py-6">
                            <p>{hadiah.bank}, a.n. {hadiah.nama}</p>
                            <p className="mt-1 text-4xl font-extrabold tracking-tighter">{hadiah.nomor}</p>
                            <CopyButton text={hadiah.nomor} className="mt-5 w-full cursor-pointer border border-black py-3 font-bold transition-colors hover:bg-black hover:text-white" />
                        </Reveal>
                    ))}
                </section>

                {/* Ucapan */}
                <section className="px-5 py-24">
                    <h2 className="mb-10 text-5xl leading-none font-extrabold tracking-tighter">Tulis ucapan</h2>
                    <WishForm
                        inputClass="w-full border-b border-black bg-transparent py-3"
                        buttonClass="mt-2 cursor-pointer bg-black py-4 font-bold text-white transition-colors hover:bg-neutral-700"
                        itemClass="border-t border-neutral-300 py-4"
                    />
                </section>

                {/* Penutup */}
                <footer className="@container bg-black px-5 pt-16 pb-28 text-white">
                    <p className="max-w-72">Terima kasih atas doa dan kehadiran Anda. Sampai bertemu di hari bahagia kami.</p>
                    <p className="huruf-lebar mt-12 text-[21cqw]">{pria.panggilan}<br />&amp;<br />{wanita.panggilan}</p>
                </footer>
            </InvitationLayout>
        </>
    );
}
