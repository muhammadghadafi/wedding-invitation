import { motion } from "motion/react";
import buket from "../assets/foto/buket.jpg";
import cincin from "../assets/foto/cincin.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import kursi from "../assets/foto/kursi.jpg";
import pantai from "../assets/foto/pantai.jpg";
import senja from "../assets/foto/senja.jpg";
import undangan from "../constants/undangan";
import CopyButton from "./CopyButton";
import Countdown from "./Countdown";
import PhotoSlideshow from "./PhotoSlideshow";
import Reveal from "./Reveal";
import ScratchCard from "./ScratchCard";
import WishForm from "./WishForm";

const { pria, wanita } = undangan;
const foto = [
    { foto: pantai, alt: "Kedua mempelai di tepi pantai", posisi: "50% 45%" },
    { foto: senja, alt: "Kedua mempelai berjalan bergandengan", posisi: "50% 88%" },
    { foto: gandengan, alt: "Kedua mempelai berpegangan tangan", posisi: "58% 50%" },
    { foto: cincin, alt: "Cincin pernikahan kedua mempelai", posisi: "32% 50%" },
    { foto: buket, alt: "Buket bunga mempelai", posisi: "75% 50%" },
    { foto: kursi, alt: "Dua kursi pengantin berhias bunga", posisi: "50% 50%" }
];
const miring = ["-rotate-3", "rotate-2", "rotate-3", "-rotate-2", "-rotate-1", "rotate-3"];
const mosaik = ["col-span-2 aspect-[4/3]", "aspect-[3/4]", "aspect-[3/4]", "aspect-square", "aspect-square", "col-span-2 aspect-[16/9]"];

// Satu bagian halaman. jenis: "terang" atau "gelap", warnanya dari tema
function Section({ tema, jenis, className = "", children }) {
    const { Tepi, Pola } = tema;

    return (
        <>
            <section className={`relative ${tema[jenis].kotak} ${className}`}>
                <Tepi className={`absolute inset-x-0 bottom-[calc(100%-1px)] z-1 ${tema[jenis].tepi}`} />
                {jenis === "gelap" && Pola && <Pola />}
                <div className="relative px-6 py-20">{children}</div>
            </section>
        </>
    );
}

// Isi undangan setelah adegan pembuka. Bentuk dan warnanya mengikuti tema
export default function ThemeSections({ tema }) {
    const { Lambang } = tema;

    return (
        <>
            {/* Ayat dan mempelai */}
            <Section tema={tema} jenis="terang" className="text-center">
                <Reveal from="zoom">
                    <div className={`mx-auto aspect-[3/4] max-w-72 overflow-hidden ${tema.bingkai}`}>
                        <PhotoSlideshow photos={foto.slice(0, 4)} />
                    </div>
                </Reveal>
                <Reveal className="mt-12">
                    <p>{tema.pakaiAyat ? undangan.ayat : undangan.kalimat}</p>
                    {tema.pakaiAyat && <p className="mt-3 font-bold">{undangan.sumberAyat}</p>}
                </Reveal>
                {[pria, wanita].map((orang, index) => (
                    <Reveal key={orang.nama} from={index ? "kanan" : "kiri"} className="mt-14">
                        <Lambang>{orang.panggilan[0]}</Lambang>
                        <h3 className={`mt-5 text-4xl ${tema.nama}`}>{orang.nama}</h3>
                        <p className="mx-auto mt-2 max-w-64">{orang.orangTua}</p>
                    </Reveal>
                ))}
            </Section>

            {/* Hitung mundur dan acara */}
            <Section tema={tema} jenis="gelap" className="text-center">
                <Reveal>
                    <h2 className={`text-4xl ${tema.judul}`}>Menuju hari bahagia</h2>
                    <p className="mt-3">Tanggalnya masih rahasia. Gosok dulu, ya.</p>
                    <ScratchCard color={tema.gosok[0]} textColor={tema.gosok[1]} className={`mt-5 ${tema.kotakAngka}`}>
                        <p className={`px-4 py-7 text-3xl ${tema.judul}`}>{undangan.tanggal}</p>
                    </ScratchCard>
                    <Countdown
                        target={undangan.waktuMulai}
                        className="mt-8 gap-2"
                        boxClass={`py-4 ${tema.kotakAngka}`}
                        numberClass={`text-4xl ${tema.judul}`}
                        labelClass="text-base"
                    />
                </Reveal>
                {undangan.acara.map((acara, index) => (
                    <Reveal key={acara.nama} from={index ? "kanan" : "kiri"} className={`relative mt-8 px-6 ${tema.kartu}`}>
                        <h3 className={`text-3xl ${tema.nama}`}>{acara.nama}</h3>
                        <p className="mt-4">{undangan.tanggal}<br />{acara.jam}</p>
                        <p className="mt-4 font-bold">{acara.tempat}</p>
                        <p>{acara.alamat}</p>
                        <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-block ${tema.tombol}`}>Lihat lokasi</a>
                    </Reveal>
                ))}
            </Section>

            {/* Cerita dan galeri */}
            <Section tema={tema} jenis="terang">
                <h2 className={`text-center text-4xl ${tema.judul}`}>Perjalanan kami</h2>
                {tema.cerita === "kartu" ? (
                    <div className="mt-10 grid gap-5">
                        {undangan.cerita.map((cerita, index) => (
                            <Reveal key={cerita.tahun} from={index % 2 ? "kanan" : "kiri"} className={`w-[88%] p-6 ${index % 2 ? "ml-auto" : ""} ${tema.kartuCerita}`}>
                                <p className={`text-4xl ${tema.nama}`}>{cerita.tahun}</p>
                                <h3 className="mt-1 font-bold">{cerita.judul}</h3>
                                <p>{cerita.isi}</p>
                            </Reveal>
                        ))}
                    </div>
                ) : (
                    <ol className={`mt-10 ml-2 border-l-2 ${tema.garis}`}>
                        {undangan.cerita.map((cerita) => (
                            <li key={cerita.tahun} className="relative pb-10 pl-8 last:pb-0">
                                <span className={`absolute top-2 -left-[9px] size-4 ${tema.titik}`} />
                                <Reveal from="kanan">
                                    <p className={`text-3xl ${tema.nama}`}>{cerita.tahun}</p>
                                    <h3 className="mt-1 font-bold">{cerita.judul}</h3>
                                    <p>{cerita.isi}</p>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                )}

                <h2 className={`mt-20 text-center text-4xl ${tema.judul}`}>Galeri</h2>
                {tema.galeri === "geser" && (
                    <div className="tanpa-scrollbar -mx-6 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6" tabIndex={0} role="group" aria-label="Galeri foto">
                        {foto.map((item) => (
                            <img key={item.alt} src={item.foto} alt={item.alt} style={{ objectPosition: item.posisi }} className={`aspect-[3/4] w-[74%] shrink-0 snap-start object-cover ${tema.foto}`} />
                        ))}
                    </div>
                )}
                {tema.galeri === "polaroid" && (
                    <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-5">
                        {foto.map((item, index) => (
                            <Reveal key={item.alt} from={index % 2 ? "kanan" : "kiri"}>
                                <motion.div drag="x" dragSnapToOrigin whileDrag={{ scale: 1.15, zIndex: 5 }} whileTap={{ scale: 1.1 }} className={`relative cursor-grab bg-white p-2 pb-8 shadow-lg ${miring[index]}`}>
                                    <img src={item.foto} alt={item.alt} draggable={false} style={{ objectPosition: item.posisi }} className="aspect-square w-full object-cover" />
                                </motion.div>
                            </Reveal>
                        ))}
                    </div>
                )}
                {tema.galeri === "mosaik" && (
                    <div className="mt-8 grid grid-cols-2 gap-3">
                        {foto.map((item, index) => (
                            <Reveal key={item.alt} from="zoom" className={`overflow-hidden ${mosaik[index]} ${tema.foto}`}>
                                <img src={item.foto} alt={item.alt} style={{ objectPosition: item.posisi }} className="size-full object-cover" />
                            </Reveal>
                        ))}
                    </div>
                )}
            </Section>

            {/* Tanda kasih */}
            <Section tema={tema} jenis="gelap" className="text-center">
                <h2 className={`text-4xl ${tema.judul}`}>Tanda kasih</h2>
                {undangan.hadiah.map((hadiah, index) => (
                    <Reveal key={hadiah.bank} from={index ? "kanan" : "kiri"} className={`relative mt-8 px-6 ${tema.kartu}`}>
                        <p>{hadiah.bank}</p>
                        <p className="my-1 text-2xl font-bold">{hadiah.nomor}</p>
                        <p>a.n. {hadiah.nama}</p>
                        <CopyButton text={hadiah.nomor} className={`mt-4 cursor-pointer ${tema.tombol}`} />
                    </Reveal>
                ))}
            </Section>

            {/* Ucapan */}
            <Section tema={tema} jenis="terang">
                <h2 className={`mb-8 text-center text-4xl ${tema.judul}`}>Ucapan dan doa</h2>
                <WishForm inputClass={`w-full px-4 py-3 ${tema.input}`} buttonClass={`cursor-pointer ${tema.tombol}`} itemClass={tema.ucapan} />
            </Section>

            {/* Penutup */}
            <Section tema={tema} jenis="gelap" className="pb-12 text-center">
                <p>Kehadiran dan doa restu Anda adalah kehormatan bagi kami. Terima kasih.</p>
                <p className={`mt-6 text-5xl ${tema.judul}`}>{pria.panggilan} &amp; {wanita.panggilan}</p>
            </Section>
        </>
    );
}
