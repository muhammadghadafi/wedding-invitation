import { motion } from "motion/react";
import buket from "../assets/foto/buket.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import pelaminan from "../assets/foto/pelaminan.jpg";
import senja from "../assets/foto/senja.jpg";
import AdatScene from "../components/AdatScene";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import InvitationLayout from "../components/InvitationLayout";
import PhotoSlideshow from "../components/PhotoSlideshow";
import Reveal from "../components/Reveal";
import { Medallion, SongketBand, SongketField } from "../components/Songket";
import WishForm from "../components/WishForm";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const foto = [
    { foto: senja, alt: "Kedua mempelai berjalan bergandengan", posisi: "50% 88%" },
    { foto: gandengan, alt: "Kedua mempelai berpegangan tangan", posisi: "55% 50%" },
    { foto: buket, alt: "Buket bunga mempelai", posisi: "75% 50%" }
];
const tombol = "inline-block cursor-pointer bg-emas px-7 py-3 text-lg font-bold text-marun-tua transition-colors hover:bg-gading";

// Cover: dua daun pintu songket yang terbuka ke samping
function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden font-alegreya text-gading"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1, delay: 1.8 }}
            >
                {["left", "right"].map((side) => (
                    <motion.div
                        key={side}
                        className={`absolute inset-y-0 w-1/2 overflow-hidden border-emas/70 bg-marun ${side === "left" ? "left-0 border-r" : "right-0 border-l"}`}
                        exit={{ x: side === "left" ? "-101%" : "101%" }}
                        transition={{ duration: 1.4, delay: 0.35, ease: [0.7, 0, 0.2, 1] }}
                    >
                        <SongketField className="text-emas/25" />
                        <div className="absolute inset-4 border border-emas/60" />
                    </motion.div>
                ))}

                <motion.div
                    className="relative flex h-full flex-col items-center justify-center px-8 text-center"
                    exit={{ opacity: 0, scale: 1.06 }}
                    transition={{ duration: 0.5 }}
                >
                    <Medallion className="size-56 shrink-0">
                        <span className="font-marcellus text-5xl text-emas">
                            {pria.panggilan[0]}<span className="mx-1 text-2xl">&amp;</span>{wanita.panggilan[0]}
                        </span>
                    </Medallion>
                    <div className="mt-6 w-full max-w-80 border border-emas/60 bg-marun-tua px-5 py-7">
                        <h1 className="font-marcellus text-4xl"><span className="kilau">{pria.panggilan} &amp; {wanita.panggilan}</span></h1>
                        <p className="mt-5 text-lg">Kepada Bapak/Ibu/Saudara/i</p>
                        <p className="mt-1 text-2xl font-bold break-words">{guestName}</p>
                        <button type="button" onClick={handleOpen} className={`napas mt-6 ${tombol}`}>Buka undangan</button>
                    </div>
                </motion.div>
            </motion.div>
        </>
    );
}

export default function Adat() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-marun-tua"
                className="bg-marun font-alegreya text-xl leading-relaxed text-gading"
                musicClass="rounded-full bg-emas text-marun-tua"
                particles="emas"
            >
                {/* Bentuk kubah untuk bingkai foto */}
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                    <clipPath id="kubah" clipPathUnits="objectBoundingBox">
                        <path d="M0 1V.4C0 .26 .1 .2 .22 .16C.36 .12 .46 .08 .5 0C.54 .08 .64 .12 .78 .16C.9 .2 1 .26 1 .4V1Z" />
                    </clipPath>
                </svg>

                <AdatScene />

                {/* Foto mempelai */}
                <section className="bg-linear-to-b from-marun-tua to-marun text-center">
                    <Reveal from="zoom" className="px-8 pt-14 pb-16">
                        <div className="kubah mx-auto aspect-[3/4] max-w-80 bg-emas p-[3px]">
                            <div className="kubah size-full bg-marun p-2.5">
                                <div className="kubah size-full">
                                    <PhotoSlideshow photos={foto} />
                                </div>
                            </div>
                        </div>
                        <p className="mx-auto mt-9 max-w-80">Dengan memohon rahmat Allah, kami mengundang Anda untuk hadir di hari bahagia kami.</p>
                    </Reveal>
                </section>

                {/* Ayat dan mempelai */}
                <section className="bg-gading text-marun-tua">
                    <SongketBand className="bg-marun text-emas" flip />
                    <div className="px-8 py-16 text-center">
                        <Reveal>
                            <p>{undangan.ayat}</p>
                            <p className="mt-4 font-bold text-marun">{undangan.sumberAyat}</p>
                        </Reveal>
                        {[pria, wanita].map((orang, index) => (
                            <Reveal key={orang.nama} from={index ? "kanan" : "kiri"} className="mt-14">
                                <Medallion className="mx-auto size-32">
                                    <span className="font-marcellus text-4xl text-emas">{orang.panggilan[0]}</span>
                                </Medallion>
                                <h3 className="mt-5 font-marcellus text-4xl text-marun">{orang.nama}</h3>
                                <p className="mx-auto mt-2 max-w-64">{orang.orangTua}</p>
                            </Reveal>
                        ))}
                    </div>
                    <SongketBand className="bg-marun text-emas" />
                </section>

                {/* Acara */}
                <section className="relative px-6 py-16 text-center">
                    <SongketField className="text-emas/10" />
                    <div className="relative">
                        <Reveal>
                            <h2 className="font-marcellus text-4xl text-emas">Menuju hari bahagia</h2>
                            <Countdown
                                target={undangan.waktuMulai}
                                className="mt-8 gap-2"
                                boxClass="border border-emas/60 bg-marun-tua py-4"
                                numberClass="font-marcellus text-4xl text-emas"
                                labelClass="text-base"
                            />
                        </Reveal>
                        {undangan.acara.map((acara, index) => (
                            <Reveal key={acara.nama} from={index ? "kanan" : "kiri"} className="mt-8 border border-emas bg-marun-tua p-2">
                                <div className="border border-emas/50 px-5 py-9">
                                    <h3 className="font-marcellus text-3xl text-emas">{acara.nama}</h3>
                                    <p className="mt-4">{undangan.tanggal}<br />{acara.jam}</p>
                                    <p className="mt-4 font-bold">{acara.tempat}</p>
                                    <p>{acara.alamat}</p>
                                    <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={`mt-6 ${tombol}`}>Lihat lokasi</a>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* Cerita */}
                <section className="bg-gading px-6 pb-16 text-marun-tua">
                    <SongketBand className="-mx-6 w-[calc(100%+3rem)]! bg-marun text-emas" flip />
                    <h2 className="mt-14 text-center font-marcellus text-4xl text-marun">Perjalanan kami</h2>
                    <ol className="relative mt-10 ml-5 border-l-2 border-emas">
                        {undangan.cerita.map((cerita) => (
                            <li key={cerita.tahun} className="relative pb-10 pl-10 last:pb-0">
                                <Medallion className="absolute! -top-1 -left-[21px] size-10" />
                                <Reveal from="kanan">
                                    <p className="font-marcellus text-3xl text-marun">{cerita.tahun}</p>
                                    <h3 className="mt-1 font-bold">{cerita.judul}</h3>
                                    <p>{cerita.isi}</p>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Galeri */}
                <section className="bg-marun-tua px-6 py-16">
                    <h2 className="text-center font-marcellus text-4xl text-emas">Galeri</h2>
                    <div className="mt-8 grid grid-cols-2 gap-3">
                        <Reveal from="zoom" className="col-span-2">
                            <img src={pelaminan} alt="Dekorasi bunga di tempat akad" className="aspect-[3/2] w-full border border-emas/60 object-cover" />
                        </Reveal>
                        <Reveal from="kiri">
                            <img src={buket} alt="Buket bunga mempelai" className="aspect-[3/4] w-full border border-emas/60 object-cover object-[75%_50%]" />
                        </Reveal>
                        <Reveal from="kanan">
                            <img src={gandengan} alt="Kedua mempelai berpegangan tangan" className="aspect-[3/4] w-full border border-emas/60 object-cover" />
                        </Reveal>
                    </div>

                    <h2 className="mt-16 text-center font-marcellus text-4xl text-emas">Tanda kasih</h2>
                    {undangan.hadiah.map((hadiah, index) => (
                        <Reveal key={hadiah.bank} from={index ? "kanan" : "kiri"} className="mt-6 border border-emas/60 bg-marun p-6 text-center">
                            <p>{hadiah.bank}</p>
                            <p className="my-1 font-marcellus text-3xl text-emas">{hadiah.nomor}</p>
                            <p>a.n. {hadiah.nama}</p>
                            <CopyButton text={hadiah.nomor} className={`mt-4 ${tombol}`} />
                        </Reveal>
                    ))}
                </section>

                {/* Ucapan */}
                <section className="bg-gading text-marun-tua">
                    <SongketBand className="bg-marun-tua text-emas" flip />
                    <div className="px-6 py-14">
                        <h2 className="mb-8 text-center font-marcellus text-4xl text-marun">Ucapan dan doa</h2>
                        <WishForm
                            inputClass="w-full border border-marun/50 bg-white px-4 py-3"
                            buttonClass="cursor-pointer bg-marun px-7 py-3 font-bold text-gading transition-colors hover:bg-marun-tua"
                            itemClass="border-t border-marun/25 py-4"
                        />
                    </div>
                </section>

                {/* Penutup */}
                <footer className="text-center">
                    <SongketBand className="text-emas" />
                    <div className="px-8 pt-10 pb-28">
                        <p>Kehadiran dan doa restu Anda adalah kehormatan bagi kami. Terima kasih.</p>
                        <p className="mt-6 font-marcellus text-4xl text-emas">{pria.panggilan} &amp; {wanita.panggilan}</p>
                    </div>
                </footer>
            </InvitationLayout>
        </>
    );
}
