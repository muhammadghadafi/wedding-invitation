import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import cincin from "../assets/foto/cincin.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import pantai from "../assets/foto/pantai.jpg";
import senja from "../assets/foto/senja.jpg";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import InvitationLayout from "../components/InvitationLayout";
import WishForm from "../components/WishForm";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "inline-block cursor-pointer rounded-full bg-[#1d1b2e] px-5 py-2.5 font-bold text-white transition-colors hover:bg-[#5b46e8]";

// Alur percakapan. jenis kosong berarti teks biasa
const topik = {
    kapan: {
        tanya: "Kapan acaranya?",
        jawab: [
            { dari: "wanita", isi: "Catat ya, jangan sampai bentrok sama jadwal nongkrong" },
            { dari: "pria", jenis: "tanggal" },
            { dari: "pria", isi: "Iya aku juga deg-degan liat angkanya" }
        ]
    },
    lokasi: {
        tanya: "Share lokasi dong",
        jawab: [{ dari: "pria", isi: "Meluncur" }, { dari: "pria", jenis: "acara" }, { dari: "wanita", isi: "Makanannya enak kok, aku udah cobain duluan" }]
    },
    cerita: {
        tanya: "Kok bisa jadian sih?",
        jawab: [
            { dari: "wanita", isi: "Panjang ceritanya" },
            ...undangan.cerita.map((cerita, index) => ({ dari: index % 2 ? "wanita" : "pria", isi: `${cerita.tahun}: ${cerita.isi}` })),
            { dari: "wanita", isi: "Versi dia suka dilebih-lebihin" }
        ]
    },
    foto: {
        tanya: "Pap dulu",
        jawab: [{ dari: "wanita", jenis: "foto", foto: [senja, gandengan, cincin] }, { dari: "pria", isi: "Aku cuma disuruh senyum 400 kali" }]
    },
    kado: {
        tanya: "Mau kado apa?",
        jawab: [{ dari: "wanita", isi: "Datang aja udah seneng banget" }, { dari: "pria", isi: "Tapi kalau maksa, ini ya" }, { dari: "pria", jenis: "hadiah" }]
    },
    ucapan: {
        tanya: "Aku mau kasih ucapan",
        jawab: [{ dari: "wanita", isi: "Aaa makasih, tulis di sini ya" }, { dari: "wanita", jenis: "ucapan" }]
    }
};

// Cover: layar kunci HP dengan notifikasi masuk
function Cover({ guestName, handleOpen }) {
    const [sekarang] = useState(() => new Date());
    const notifikasi = [`Haii ${guestName}!`, "Ada yang penting nih", "BURUAN BUKA"];

    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden bg-[linear-gradient(160deg,#5b46e8,#b06bff_45%,#ff8fb8)] font-jakarta text-white"
                exit={{ y: "-100%" }}
                transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            >
                <div className="flex h-full flex-col px-5 pt-[9%] pb-8 text-center">
                    <p className="font-bold">{sekarang.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}</p>
                    <p className="text-8xl leading-none font-bold tracking-tighter">{sekarang.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</p>
                    <div className="mt-10 grid grid-cols-1 gap-2.5">
                        {notifikasi.map((isi, index) => (
                            <motion.button
                                key={isi}
                                type="button"
                                onClick={handleOpen}
                                className="flex cursor-pointer items-center gap-3 rounded-3xl bg-white p-3.5 text-left text-[#1d1b2e]"
                                initial={{ y: -140, opacity: 0, scale: 0.8 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.5 + index * 0.6 }}
                            >
                                <img src={pantai} alt="" className="size-12 shrink-0 rounded-2xl object-cover object-[50%_35%]" />
                                <span className="min-w-0"><b className="block">{pria.panggilan} &amp; {wanita.panggilan}</b><span className="block truncate">{isi}</span></span>
                            </motion.button>
                        ))}
                    </div>
                    <div className="mt-auto">
                        <p className="mb-3">Pesan khusus untuk {guestName}</p>
                        <button type="button" onClick={handleOpen} className="napas w-full cursor-pointer rounded-full bg-[#1d1b2e] py-4 text-lg font-bold">Buka chat</button>
                    </div>
                </div>
            </motion.div>
        </>
    );
}

// Isi satu gelembung chat sesuai jenisnya
function IsiPesan({ pesan }) {
    if (pesan.jenis === "foto") {
        return (
            <>
                <div className="tanpa-scrollbar flex snap-x gap-2 overflow-x-auto" tabIndex={0} role="group" aria-label="Foto mempelai">
                    {pesan.foto.map((foto) => <img key={foto} src={foto} alt="Foto kedua mempelai" className="h-64 w-48 shrink-0 snap-center rounded-2xl object-cover object-[50%_75%]" />)}
                </div>
            </>
        );
    }

    if (pesan.jenis === "tanggal") {
        return (
            <>
                <p className="text-2xl leading-tight font-bold">{undangan.tanggal}</p>
                <Countdown target={undangan.waktuMulai} className="mt-3 gap-1.5 text-center" boxClass="rounded-xl bg-[#ece9ff] py-2" numberClass="text-xl font-bold" labelClass="text-xs" />
            </>
        );
    }

    if (pesan.jenis === "acara") {
        return (
            <>
                <div className="grid gap-4">
                    {undangan.acara.map((acara) => (
                        <div key={acara.nama}>
                            <b className="text-lg">{acara.nama}</b>
                            <p>{acara.jam}</p>
                            <p className="mb-2">{acara.tempat}, {acara.alamat}</p>
                            <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={tombol}>Buka Maps</a>
                        </div>
                    ))}
                </div>
            </>
        );
    }

    if (pesan.jenis === "hadiah") {
        return (
            <>
                <div className="grid gap-4">
                    {undangan.hadiah.map((hadiah) => (
                        <div key={hadiah.bank}>
                            <p>{hadiah.bank}, a.n. {hadiah.nama}</p>
                            <b className="mb-2 block text-lg">{hadiah.nomor}</b>
                            <CopyButton text={hadiah.nomor} className={tombol} />
                        </div>
                    ))}
                </div>
            </>
        );
    }

    if (pesan.jenis === "ucapan") {
        return (
            <>
                <WishForm inputClass="w-full rounded-xl border border-[#8d88ad] bg-white px-3 py-2.5" buttonClass={tombol} itemClass="rounded-2xl bg-[#ece9ff] px-4 py-3" />
            </>
        );
    }

    return <>{pesan.isi}</>;
}

function Percakapan() {
    const [searchParams] = useSearchParams();
    const guestName = searchParams.get("to")?.trim().slice(0, 80) || "kamu";
    const [pesan, setPesan] = useState([]);
    const [antrean, setAntrean] = useState([
        { dari: "pria", isi: `Haii ${guestName}!` },
        { dari: "wanita", isi: "Akhirnya dibuka juga" },
        { dari: "pria", isi: "Jadi gini..." },
        { dari: "wanita", jenis: "foto", foto: [pantai] },
        { dari: "wanita", isi: "KAMI NIKAH!!!", besar: true },
        { dari: "pria", isi: "Kamu wajib datang. Mau tanya apa dulu?" }
    ]);
    const [sudah, setSudah] = useState([]);
    const layarRef = useRef(null);
    const mengetik = antrean[0];

    // Mengirim pesan di antrean satu per satu, seperti orang sedang mengetik
    useEffect(() => {
        if (!antrean.length) {
            return;
        }

        const timeout = setTimeout(() => {
            setPesan((previous) => [...previous, antrean[0]]);
            setAntrean((previous) => previous.slice(1));
        }, pesan.length ? 1050 : 500);

        return () => clearTimeout(timeout);
    }, [antrean, pesan.length]);

    // Selalu menampilkan pesan terbaru
    useEffect(() => {
        layarRef.current?.scrollTo({ top: layarRef.current.scrollHeight, behavior: "smooth" });
    }, [pesan, mengetik]);

    // Tamu memilih balasan
    function handleReply(nama) {
        setPesan((previous) => [...previous, { dari: "tamu", isi: topik[nama].tanya }]);
        setAntrean(topik[nama].jawab);
        setSudah((previous) => [...previous, nama]);
    }

    const pilihan = Object.keys(topik).filter((nama) => !sudah.includes(nama));

    return (
        <>
            <section className="flex h-svh flex-col bg-[#ece9ff]">
                <header className="flex items-center gap-3 bg-white px-4 py-3 shadow-sm">
                    <img src={pantai} alt="" className="size-11 rounded-full object-cover object-[50%_35%]" />
                    <div className="leading-tight">
                        <h1 className="font-bold">{pria.panggilan} &amp; {wanita.panggilan}</h1>
                        <p className="text-sm text-[#5d5880]">{mengetik ? `${undangan[mengetik.dari].panggilan} sedang mengetik...` : "online, menunggu kamu"}</p>
                    </div>
                </header>

                <div ref={layarRef} className="flex-1 overflow-y-auto px-3 py-5" aria-live="polite">
                    {pesan.map((item, index) => {
                        const tamu = item.dari === "tamu";
                        const pertama = pesan[index - 1]?.dari !== item.dari;

                        return (
                            <motion.div
                                key={index}
                                className={`flex ${tamu ? "justify-end" : ""} ${pertama ? "mt-4" : "mt-1.5"}`}
                                initial={{ opacity: 0, scale: 0.6, x: tamu ? 60 : -60 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                            >
                                <div
                                    className={`max-w-[84%] min-w-0 rounded-3xl px-4 py-2.5 break-words ${tamu ? "rounded-br-md bg-[#5b46e8] text-white" : "rounded-bl-md bg-white"} ${item.besar ? "text-4xl leading-tight font-bold text-[#d6246e]" : ""} ${item.jenis === "ucapan" ? "w-full" : ""}`}
                                >
                                    {!tamu && pertama && <b className={`block text-sm ${item.dari === "pria" ? "text-[#5b46e8]" : "text-[#c2185b]"}`}>{undangan[item.dari].panggilan}</b>}
                                    <IsiPesan pesan={item} />
                                </div>
                            </motion.div>
                        );
                    })}

                    {/* Titik-titik sedang mengetik */}
                    {mengetik && (
                        <div className="mt-3 flex w-fit gap-1.5 rounded-3xl rounded-bl-md bg-white px-4 py-4">
                            {[0, 1, 2].map((titik) => (
                                <motion.span key={titik} className="size-2 rounded-full bg-[#5d5880]" animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, delay: titik * 0.15, repeat: Infinity }} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Pilihan balasan */}
                <div className="min-h-24 bg-white px-3 py-3">
                    <AnimatePresence mode="wait">
                        {!mengetik && (
                            <motion.div key={sudah.length} className="flex flex-wrap justify-end gap-2" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                {pilihan.map((nama) => (
                                    <motion.button key={nama} type="button" whileTap={{ scale: 0.9 }} onClick={() => handleReply(nama)} className="cursor-pointer rounded-full border-2 border-[#5b46e8] px-4 py-2 font-bold text-[#4330c4] transition-colors hover:bg-[#ece9ff]">
                                        {topik[nama].tanya}
                                    </motion.button>
                                ))}
                                {!pilihan.length && (
                                    <button type="button" onClick={() => setSudah([])} className="w-full cursor-pointer rounded-full bg-[#5b46e8] py-3 font-bold text-white">Sampai ketemu! Tanya lagi?</button>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </>
    );
}

export default function Chat() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-[#cfc8ff]"
                className="font-jakarta leading-snug text-[#1d1b2e]"
                musicClass="rounded-full bg-[#1d1b2e] text-white"
                musicPosition="top-2.5"
            >
                <Percakapan />
            </InvitationLayout>
        </>
    );
}
