import { motion } from "motion/react";
import bunga1 from "../assets/floral/bunga-1.webp";
import rangkaian from "../assets/floral/rangkaian.webp";
import sudut from "../assets/floral/sudut.webp";
import cincin from "../assets/foto/cincin.jpg";
import kursi from "../assets/foto/kursi.jpg";
import meja from "../assets/foto/meja.jpg";
import pantai from "../assets/foto/pantai.jpg";
import pelaminan from "../assets/foto/pelaminan.jpg";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import FloralScene from "../components/FloralScene";
import InvitationLayout from "../components/InvitationLayout";
import Reveal from "../components/Reveal";
import WishForm from "../components/WishForm";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const foto = [
    { foto: pantai, alt: "Kedua mempelai di tepi pantai", posisi: "50% 40%" },
    { foto: cincin, alt: "Cincin pernikahan kedua mempelai", posisi: "30% 50%" }
];
const galeri = [
    { foto: cincin, alt: "Cincin pernikahan kedua mempelai", gaya: "rounded-t-full object-[30%_50%]" },
    { foto: meja, alt: "Meja jamuan dengan bunga", gaya: "mt-12 rounded-b-full" },
    { foto: kursi, alt: "Dua kursi pengantin berhias bunga", gaya: "rounded-t-full" },
    { foto: pelaminan, alt: "Lorong pelaminan dengan bunga", gaya: "mt-12 rounded-b-full object-[15%_50%]" }
];
const tombol = "inline-block cursor-pointer rounded-full bg-sage px-7 py-3 font-bold text-white transition-colors hover:bg-hutan";
const gerakBunga = { duration: 1.3, ease: [0.5, 0, 0.2, 1] };

// Cover: bunga di sudut menyingkir saat undangan dibuka
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden bg-kertas font-nunito text-hutan"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
            >
                <motion.div
                    className="absolute -top-10 -left-12 w-[82%]"
                    initial={{ x: -60, y: -60, opacity: 0 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    exit={{ x: "-90%", y: "-90%", rotate: -20 }}
                    transition={gerakBunga}
                >
                    <img src={sudut} alt="" className="ayun origin-top-left" />
                </motion.div>
                <motion.div
                    className="absolute -right-12 -bottom-10 w-[82%]"
                    initial={{ x: 60, y: 60, opacity: 0 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    exit={{ x: "90%", y: "90%", rotate: -20 }}
                    transition={gerakBunga}
                >
                    <div className="rotate-180"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                </motion.div>

                <motion.div
                    className="relative flex h-full flex-col items-center justify-center px-10 text-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h1 className="font-parisienne text-7xl leading-[0.95] text-sage">
                        {pria.panggilan}<br /><span className="text-5xl">&amp;</span> {wanita.panggilan}
                    </h1>
                    <div className="mt-7 rounded-3xl bg-kertas/85 px-6 py-4">
                        <p>Kepada Bapak/Ibu/Saudara/i</p>
                        <p className="mt-1 font-gilda text-2xl break-words">{guestName}</p>
                    </div>
                    <button type="button" onClick={handleOpen} className={`napas mt-4 ${tombol}`}>Buka undangan</button>
                </motion.div>
            </motion.div>
        </>
    );
}

export default function Floral() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-[#dfe6d8]"
                className="bg-kertas font-nunito text-lg leading-relaxed text-hutan"
                musicClass="rounded-full bg-sage text-white"
                particles="kelopak"
            >
                <FloralScene photos={foto} />

                {/* Ayat */}
                <section className="bg-kelopak px-9 pt-16 pb-16 text-center">
                    <Reveal from="zoom">
                        <p className="font-gilda text-xl leading-loose">{undangan.ayat}</p>
                        <p className="mt-4 font-bold">{undangan.sumberAyat}</p>
                    </Reveal>
                </section>

                {/* Mempelai */}
                <section className="relative overflow-hidden px-8 py-20 text-center">
                    <div className="absolute -top-6 -right-10 w-64 rotate-90"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                    <div className="absolute -bottom-6 -left-10 w-64 -rotate-90"><img src={sudut} alt="" className="ayun origin-top-left" /></div>
                    <div className="relative pt-28 pb-32">
                        <Reveal from="kiri">
                            <h3 className="font-parisienne text-5xl text-sage">{pria.nama}</h3>
                            <p className="mx-auto mt-3 max-w-64">{pria.orangTua}</p>
                        </Reveal>
                        <p className="my-7 font-parisienne text-5xl text-[#b9705f]">&amp;</p>
                        <Reveal from="kanan">
                            <h3 className="font-parisienne text-5xl text-sage">{wanita.nama}</h3>
                            <p className="mx-auto mt-3 max-w-64">{wanita.orangTua}</p>
                        </Reveal>
                    </div>
                </section>

                {/* Acara */}
                <section className="rounded-[4rem] bg-hutan px-6 py-20 text-center text-kertas">
                    <Reveal>
                        <h2 className="font-gilda text-4xl">Simpan tanggalnya</h2>
                        <Countdown
                            target={undangan.waktuMulai}
                            className="mt-8"
                            numberClass="font-gilda text-5xl text-kelopak"
                            labelClass="mt-1 text-base"
                        />
                    </Reveal>
                    {undangan.acara.map((acara) => (
                        <Reveal key={acara.nama} from="zoom" className="mt-10 rounded-t-[12rem] rounded-b-[2.5rem] bg-kertas px-8 pt-24 pb-10 text-hutan">
                            <h3 className="font-parisienne text-5xl text-sage">{acara.nama}</h3>
                            <p className="mt-4">{undangan.tanggal}<br />{acara.jam}</p>
                            <p className="mt-4 font-bold">{acara.tempat}</p>
                            <p>{acara.alamat}</p>
                            <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={`mt-6 ${tombol}`}>Lihat lokasi</a>
                        </Reveal>
                    ))}
                </section>

                {/* Cerita */}
                <section className="px-7 pt-20">
                    <h2 className="text-center font-gilda text-4xl">Cerita kami</h2>
                    <ol className="mt-10">
                        {undangan.cerita.map((cerita, index) => (
                            <li key={cerita.tahun} className={`flex items-center gap-5 py-4 ${index % 2 ? "flex-row-reverse text-right" : ""}`}>
                                <Reveal from="zoom" className="relative grid w-28 shrink-0 place-items-center">
                                    <img src={bunga1} alt="" className="putar" />
                                    <span className="absolute rounded-full bg-kertas/90 px-3 py-1 font-gilda text-xl">{cerita.tahun}</span>
                                </Reveal>
                                <Reveal from={index % 2 ? "kiri" : "kanan"}>
                                    <h3 className="font-gilda text-2xl text-sage">{cerita.judul}</h3>
                                    <p className="mt-1">{cerita.isi}</p>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Galeri */}
                <section className="px-6 py-20">
                    <h2 className="text-center font-gilda text-4xl">Galeri</h2>
                    <div className="mt-10 grid grid-cols-2 gap-4">
                        {galeri.map((item, index) => (
                            <Reveal key={item.alt} from={index % 2 ? "kanan" : "kiri"}>
                                <img src={item.foto} alt={item.alt} className={`aspect-[3/4] w-full object-cover ${item.gaya}`} />
                            </Reveal>
                        ))}
                    </div>

                    <h2 className="mt-20 text-center font-gilda text-4xl">Tanda kasih</h2>
                    {undangan.hadiah.map((hadiah) => (
                        <Reveal key={hadiah.bank} className="mt-6 rounded-[2rem] bg-kelopak p-6 text-center">
                            <p>{hadiah.bank}</p>
                            <p className="my-1 font-gilda text-3xl">{hadiah.nomor}</p>
                            <p>a.n. {hadiah.nama}</p>
                            <CopyButton text={hadiah.nomor} className={`mt-4 ${tombol}`} />
                        </Reveal>
                    ))}
                </section>

                {/* Ucapan */}
                <section className="rounded-t-[4rem] bg-kelopak px-6 py-20">
                    <h2 className="mb-8 text-center font-gilda text-4xl">Titip doa dan ucapan</h2>
                    <WishForm
                        inputClass="w-full rounded-2xl border border-sage/60 bg-white px-4 py-3"
                        buttonClass={tombol}
                        itemClass="rounded-2xl bg-white/75 px-5 py-4"
                    />
                </section>

                {/* Penutup */}
                <footer className="bg-kelopak">
                    <div className="rounded-t-[50%_5rem] bg-kertas px-8 pt-20 pb-28 text-center">
                        <img src={rangkaian} alt="" className="mx-auto w-full" />
                        <p>Terima kasih atas doa dan kehadiran Anda.</p>
                        <p className="mt-4 font-parisienne text-5xl text-sage">{pria.panggilan} &amp; {wanita.panggilan}</p>
                    </div>
                </footer>
            </InvitationLayout>
        </>
    );
}
