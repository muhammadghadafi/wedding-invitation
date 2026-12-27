import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import buket from "../assets/foto/buket.jpg";
import cincin from "../assets/foto/cincin.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import kursi from "../assets/foto/kursi.jpg";
import meja from "../assets/foto/meja.jpg";
import pantai from "../assets/foto/pantai.jpg";
import pelaminan from "../assets/foto/pelaminan.jpg";
import senja from "../assets/foto/senja.jpg";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import InvitationLayout from "../components/InvitationLayout";
import Reveal from "../components/Reveal";
import { GuestCard } from "../components/Scene";
import WishForm from "../components/WishForm";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const akun = `${pria.panggilan}.${wanita.panggilan}`.toLowerCase();
const warnaCincin = "bg-[conic-gradient(from_210deg,#ff7a59,#ff3d77,#8b4dff,#2f8bff,#ff7a59)]";
const tombol = "rounded-xl bg-[#ff5c7f] px-6 py-3 font-bold text-[#1c0009] transition-colors hover:bg-[#ff92a9]";
const lamaStory = 5000;
const stories = [
    { foto: pantai, posisi: "50% 50%", judul: `${pria.panggilan} & ${wanita.panggilan}`, isi: "Kami akan menikah" },
    { foto: gandengan, posisi: "58% 50%", judul: "Simpan tanggalnya", isi: undangan.tanggal },
    ...undangan.acara.map((acara, index) => ({
        foto: index ? senja : pelaminan,
        posisi: index ? "50% 90%" : "20% 50%",
        judul: acara.nama,
        isi: `${acara.jam}, ${acara.tempat}`
    })),
    { foto: cincin, posisi: "32% 50%", judul: "Kami tunggu, ya", isi: "Scroll untuk melihat undangan" }
];
const kisi = [
    { foto: pantai, alt: "Kedua mempelai di tepi pantai", posisi: "50% 45%" },
    { foto: buket, alt: "Buket bunga mempelai", posisi: "75% 50%" },
    { foto: senja, alt: "Kedua mempelai berjalan bergandengan", posisi: "50% 88%" },
    { foto: meja, alt: "Meja jamuan dengan bunga", posisi: "50% 50%" },
    { foto: cincin, alt: "Cincin pernikahan kedua mempelai", posisi: "32% 50%" },
    { foto: kursi, alt: "Dua kursi pengantin berhias bunga", posisi: "50% 50%" }
];
const posts = undangan.cerita.map((cerita, index) => ({ ...cerita, foto: kisi[[5, 2, 4][index % 3]] }));

function Hati({ isi = false, className = "" }) {
    return (
        <>
            <svg viewBox="0 0 24 24" className={className} fill={isi ? "#ff3d66" : "none"} stroke={isi ? "#ff3d66" : "currentColor"} strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20.5C3 14.5 2.5 10 2.5 8.5A5 5 0 0 1 12 6.2A5 5 0 0 1 21.5 8.5C21.5 10 21 14.5 12 20.5Z" />
            </svg>
        </>
    );
}

function FotoProfil({ className = "" }) {
    return (
        <>
            <div className={`rounded-full p-[3px] ${warnaCincin} ${className}`}>
                <img src={pantai} alt="" className="size-full rounded-full border-2 border-[#0e0e12] object-cover object-[50%_30%]" />
            </div>
        </>
    );
}

function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden bg-[#0e0e12] font-jakarta text-white"
                exit={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            >
                <img src={pantai} alt="" className="absolute inset-0 size-full scale-125 object-cover opacity-45 blur-2xl" />
                <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
                    <div className="relative grid size-48 shrink-0 place-items-center">
                        <div className={`putar absolute inset-0 rounded-full ${warnaCincin}`} style={{ animationDuration: "5s" }} />
                        <img src={pantai} alt="" className="relative size-[182px] rounded-full border-4 border-[#0e0e12] object-cover object-[50%_30%]" />
                    </div>
                    <h1 className="mt-6 text-3xl font-bold">{pria.panggilan} &amp; {wanita.panggilan}</h1>
                    <p className="mt-1 text-white/80">membagikan story untuk Anda</p>
                    <GuestCard guestName={guestName} handleOpen={handleOpen} className="mt-10" sapaan="Khusus buat" nameClass="text-2xl font-bold" buttonClass={tombol} />
                </div>
            </motion.div>
        </>
    );
}

// Story layar penuh: maju otomatis, ketuk kiri atau kanan untuk pindah
function StoryViewer() {
    const [active, setActive] = useState(0);
    const story = stories[active];

    useEffect(() => {
        const timeout = setTimeout(() => setActive((previous) => (previous + 1) % stories.length), lamaStory);

        return () => clearTimeout(timeout);
    }, [active]);

    function handleMove(step) {
        setActive((previous) => (previous + step + stories.length) % stories.length);
    }

    return (
        <>
            <section className="relative h-svh min-h-[620px] overflow-hidden bg-black">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={active}
                        className="absolute inset-0"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <img src={story.foto} alt="" className="ken-burns size-full object-cover" style={{ objectPosition: story.posisi }} />
                        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/75" />
                        <motion.div
                            className="absolute inset-x-6 bottom-28"
                            initial={{ y: 60, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.45 }}
                        >
                            <h2 className="text-5xl leading-none font-bold tracking-tight">{story.judul}</h2>
                            <p className="mt-4 inline-block -rotate-2 rounded-lg bg-white px-3 py-1.5 font-bold text-black">{story.isi}</p>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>

                {/* Garis waktu story */}
                <div className="absolute inset-x-3 top-3 z-1">
                    <div className="flex gap-1">
                        {stories.map((item, index) => (
                            <div key={item.judul} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
                                {index < active && <div className="h-full bg-white" />}
                                {index === active && (
                                    <motion.div
                                        className="h-full bg-white"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: lamaStory / 1000, ease: "linear" }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                        <FotoProfil className="size-10" />
                        <span className="font-bold">{akun}</span>
                    </div>
                </div>

                <button type="button" aria-label="Story sebelumnya" onClick={() => handleMove(-1)} className="absolute inset-y-20 left-0 w-1/3 cursor-pointer" />
                <button type="button" aria-label="Story berikutnya" onClick={() => handleMove(1)} className="absolute inset-y-20 right-0 w-2/3 cursor-pointer" />
                <div className="apung pointer-events-none absolute inset-x-0 bottom-7 text-center text-sm font-bold">
                    Lihat undangan
                    <svg viewBox="0 0 24 24" className="mx-auto size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M5 9l7 7 7-7" />
                    </svg>
                </div>
            </section>
        </>
    );
}

// Satu postingan. Ketuk dua kali fotonya untuk menyukai
function Post({ post }) {
    const [liked, setLiked] = useState(false);
    const [burst, setBurst] = useState(0);

    function handleDoubleClick() {
        setLiked(true);
        setBurst((previous) => previous + 1);
    }

    return (
        <>
            <article className="border-b border-white/12 pb-6">
                <div className="flex items-center gap-3 px-4 py-3">
                    <FotoProfil className="size-10" />
                    <div className="leading-tight">
                        <p className="font-bold">{akun}</p>
                        <p className="text-sm text-white/70">{post.tahun}</p>
                    </div>
                </div>
                <div className="relative grid touch-manipulation place-items-center overflow-hidden select-none" onDoubleClick={handleDoubleClick}>
                    <img src={post.foto.foto} alt={post.foto.alt} className="aspect-square w-full object-cover" style={{ objectPosition: post.foto.posisi }} />
                    {burst > 0 && (
                        <motion.div
                            key={burst}
                            className="pointer-events-none absolute"
                            initial={{ scale: 0, rotate: -20 }}
                            animate={{ scale: [0, 1.3, 1, 1.1], rotate: 0, opacity: [1, 1, 1, 0] }}
                            transition={{ duration: 1.1 }}
                        >
                            <Hati isi className="size-32 drop-shadow-xl" />
                        </motion.div>
                    )}
                </div>
                <div className="px-4 pt-3">
                    <motion.button
                        type="button"
                        whileTap={{ scale: 0.7 }}
                        onClick={() => setLiked((previous) => !previous)}
                        aria-pressed={liked}
                        className="flex cursor-pointer items-center gap-2 font-bold"
                    >
                        <Hati isi={liked} className="size-8" />
                        {liked ? "Anda menyukai ini" : "Suka"}
                    </motion.button>
                    <p className="mt-2"><b>{post.judul}.</b> {post.isi}</p>
                </div>
            </article>
        </>
    );
}

export default function Story() {
    const acaraRef = useRef(null);
    const ceritaRef = useRef(null);
    const kadoRef = useRef(null);
    const ucapanRef = useRef(null);
    const sorotan = [
        { nama: "Acara", foto: pelaminan, tujuan: acaraRef },
        { nama: "Cerita", foto: gandengan, tujuan: ceritaRef },
        { nama: "Kado", foto: buket, tujuan: kadoRef },
        { nama: "Ucapan", foto: cincin, tujuan: ucapanRef }
    ];

    // Menuju bagian yang dipilih
    function handleHighlight(tujuan) {
        tujuan.current?.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-black"
                className="bg-[#0e0e12] font-jakarta leading-relaxed text-white"
                musicClass="rounded-full bg-white text-black"
                particles="hati"
            >
                <StoryViewer />

                {/* Profil */}
                <section className="px-4 pt-8">
                    <Reveal>
                        <div className="flex items-center gap-5">
                            <FotoProfil className="size-24 shrink-0" />
                            <div>
                                <p className="text-white/75">{akun}</p>
                                <h2 className="text-xl leading-snug font-bold">{pria.nama}<br />&amp; {wanita.nama}</h2>
                            </div>
                        </div>
                        <p className="mt-4"><b>{pria.panggilan}.</b> {pria.orangTua}.</p>
                        <p><b>{wanita.panggilan}.</b> {wanita.orangTua}.</p>
                    </Reveal>
                    <div className="mt-6 grid grid-cols-4 gap-3 text-center text-sm">
                        {sorotan.map((item) => (
                            <button key={item.nama} type="button" onClick={() => handleHighlight(item.tujuan)} className="cursor-pointer">
                                <img src={item.foto} alt="" className="mx-auto mb-1.5 size-16 rounded-full border-2 border-[#0e0e12] object-cover outline-2 outline-white/40" />
                                {item.nama}
                            </button>
                        ))}
                    </div>
                </section>

                <section className="mt-8 grid grid-cols-3 gap-0.5">
                    {kisi.map((item, index) => (
                        <Reveal key={item.alt} from="zoom" delay={(index % 3) * 0.12}>
                            <img src={item.foto} alt={item.alt} className="aspect-[4/5] w-full object-cover" style={{ objectPosition: item.posisi }} />
                        </Reveal>
                    ))}
                </section>

                <section className="px-6 py-16 text-center">
                    <p className="text-xl font-bold">{undangan.kalimat}</p>
                </section>

                {/* Acara */}
                <section ref={acaraRef} className="scroll-mt-4 px-4">
                    <h2 className="text-3xl font-bold tracking-tight">Menuju hari bahagia</h2>
                    <Countdown
                        target={undangan.waktuMulai}
                        className="mt-5 gap-2 text-center"
                        boxClass="rounded-2xl bg-white/10 py-4"
                        numberClass="text-3xl font-bold"
                        labelClass="text-sm"
                    />
                    {undangan.acara.map((acara, index) => (
                        <Reveal key={acara.nama} from={index ? "kanan" : "kiri"} className={`mt-4 rounded-3xl p-[2px] ${warnaCincin}`}>
                            <div className="rounded-[calc(1.5rem-2px)] bg-[#17171d] p-6">
                                <h3 className="text-2xl font-bold">{acara.nama}</h3>
                                <p className="mt-2">{undangan.tanggal}, {acara.jam}</p>
                                <p className="mt-2 font-bold">{acara.tempat}</p>
                                <p>{acara.alamat}</p>
                                <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-block ${tombol}`}>Lihat lokasi</a>
                            </div>
                        </Reveal>
                    ))}
                </section>

                {/* Cerita sebagai postingan */}
                <section ref={ceritaRef} className="mt-16 scroll-mt-4">
                    <h2 className="px-4 text-3xl font-bold tracking-tight">Perjalanan kami</h2>
                    <p className="mt-1 px-4 pb-3 text-white/75">Ketuk dua kali fotonya untuk menyukai.</p>
                    {posts.map((post) => (
                        <Reveal key={post.tahun}><Post post={post} /></Reveal>
                    ))}
                </section>

                {/* Kado sebagai pesan */}
                <section ref={kadoRef} className="scroll-mt-4 px-4 py-16">
                    <h2 className="text-3xl font-bold tracking-tight">Tanda kasih</h2>
                    {undangan.hadiah.map((hadiah, index) => (
                        <Reveal
                            key={hadiah.bank}
                            from={index ? "kanan" : "kiri"}
                            className={`mt-5 w-[86%] rounded-3xl p-5 ${index ? "ml-auto rounded-br-md bg-[#5b35c9]" : "rounded-bl-md bg-white/12"}`}
                        >
                            <p>{hadiah.bank}, a.n. {hadiah.nama}</p>
                            <p className="text-xl font-bold">{hadiah.nomor}</p>
                            <CopyButton text={hadiah.nomor} className="mt-3 cursor-pointer rounded-xl bg-white px-5 py-2.5 font-bold text-black" />
                        </Reveal>
                    ))}
                </section>

                {/* Ucapan sebagai komentar */}
                <section ref={ucapanRef} className="scroll-mt-4 px-4 pb-16">
                    <h2 className="mb-6 text-3xl font-bold tracking-tight">Tulis komentar</h2>
                    <WishForm
                        inputClass="w-full rounded-xl border border-white/35 bg-[#17171d] px-4 py-3 text-white"
                        buttonClass={`cursor-pointer ${tombol}`}
                        itemClass="rounded-2xl bg-white/8 px-4 py-3"
                    />
                </section>

                <footer className="px-6 pt-6 pb-28 text-center">
                    <FotoProfil className="mx-auto size-24" />
                    <p className="mt-5">Terima kasih atas doa dan kehadiran Anda.</p>
                    <p className="mt-1 text-2xl font-bold">{pria.panggilan} &amp; {wanita.panggilan}</p>
                </footer>
            </InvitationLayout>
        </>
    );
}
