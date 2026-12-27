import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, useRef, useState } from "react";
import cincin from "../assets/foto/cincin.jpg";
import gandengan from "../assets/foto/gandengan.jpg";
import pantai from "../assets/foto/pantai.jpg";
import senja from "../assets/foto/senja.jpg";
import CopyButton from "../components/CopyButton";
import Countdown from "../components/Countdown";
import InvitationLayout from "../components/InvitationLayout";
import PhotoSlideshow from "../components/PhotoSlideshow";
import WishForm from "../components/WishForm";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const timbul = "border-2 border-t-white border-l-white border-r-[#4b3f72] border-b-[#4b3f72]";
const tombol = `inline-block cursor-pointer bg-[#d5f25a] px-4 py-2 font-bold text-[#231942] active:translate-y-0.5 ${timbul}`;
const foto = [
    { foto: pantai, alt: "Kedua mempelai di tepi pantai", posisi: "50% 40%" },
    { foto: senja, alt: "Kedua mempelai berjalan bergandengan", posisi: "50% 88%" },
    { foto: gandengan, alt: "Kedua mempelai berpegangan tangan", posisi: "58% 50%" },
    { foto: cincin, alt: "Cincin pernikahan kedua mempelai", posisi: "32% 50%" }
];

// Isi tiap jendela. x dan y adalah posisi awal dalam persen layar
const aplikasi = {
    undangan: {
        nama: "undangan.exe",
        x: 7,
        y: 17,
        isi: () => (
            <div className="text-center">
                <p>Kami resmi mau</p>
                <p className="font-pixel text-3xl text-[#b3206b]">upgrade status</p>
                <h1 className="my-3 font-pixel text-6xl leading-[0.8] text-[#4a2bd6]">{pria.panggilan}<br />&amp; {wanita.panggilan}</h1>
                <p><b>{pria.nama}</b><br />{pria.orangTua}</p>
                <p className="mt-2"><b>{wanita.nama}</b><br />{wanita.orangTua}</p>
            </div>
        )
    },
    foto: { nama: "foto.jpg", x: 13, y: 4, isi: () => <div className="-m-3 aspect-square"><PhotoSlideshow photos={foto} /></div> },
    tanggal: {
        nama: "tanggal.exe",
        x: 4,
        y: 38,
        isi: () => (
            <div className="text-center">
                <p className="font-pixel text-3xl text-[#4a2bd6]">{undangan.tanggal}</p>
                <p className="my-2">Menginstal pernikahan...</p>
                <div className="h-6 border-2 border-[#4b3f72] bg-white p-0.5">
                    <motion.div className="h-full bg-[repeating-linear-gradient(90deg,#ff5da8_0_12px,transparent_12px_15px)]" initial={{ width: "0%" }} animate={{ width: "96%" }} transition={{ duration: 5, ease: "easeOut" }} />
                </div>
                <Countdown target={undangan.waktuMulai} className="mt-3 gap-1" boxClass="bg-[#231942] py-2 text-[#d5f25a]" numberClass="font-pixel text-3xl" labelClass="text-xs" />
            </div>
        )
    },
    lokasi: {
        nama: "lokasi.map",
        x: 10,
        y: 12,
        isi: () => (
            <div className="grid gap-4">
                {undangan.acara.map((acara) => (
                    <div key={acara.nama} className="border-2 border-dashed border-[#4b3f72] bg-white p-3">
                        <p className="font-pixel text-3xl text-[#b3206b]">{acara.nama}</p>
                        <p>{undangan.tanggal}, {acara.jam}</p>
                        <p className="mb-3"><b>{acara.tempat}</b><br />{acara.alamat}</p>
                        <a href={acara.maps} target="_blank" rel="noopener noreferrer" className={tombol}>Buka Maps</a>
                    </div>
                ))}
            </div>
        )
    },
    cerita: {
        nama: "cerita.txt",
        x: 8,
        y: 20,
        isi: () => (
            <div className="-m-3 grid gap-3 bg-white p-4">
                <p>{undangan.kalimat}</p>
                {undangan.cerita.map((cerita) => <p key={cerita.tahun}><b className="font-pixel text-2xl text-[#4a2bd6]">&gt; {cerita.tahun} {cerita.judul}</b><br />{cerita.isi}</p>)}
            </div>
        )
    },
    kado: {
        nama: "kado.zip",
        x: 9,
        y: 26,
        isi: () => (
            <div className="grid gap-4">
                {undangan.hadiah.map((hadiah) => (
                    <div key={hadiah.bank}>
                        <p>{hadiah.bank}, a.n. {hadiah.nama}</p>
                        <p className="mb-2 font-pixel text-3xl">{hadiah.nomor}</p>
                        <CopyButton text={hadiah.nomor} className={tombol} />
                    </div>
                ))}
            </div>
        )
    },
    ucapan: { nama: "ucapan.msg", x: 6, y: 9, isi: () => <WishForm inputClass="w-full border-2 border-[#4b3f72] bg-white px-3 py-2" buttonClass={tombol} itemClass="bg-white px-3 py-2" /> }
};

const ikon = {
    undangan: "M3 5h18v14H3zM3 6l9 8 9-8",
    foto: "M3 5h18v14H3zM5 17l5-6 4 4 2-2 3 4M15 9h2",
    tanggal: "M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h3M14 14h2",
    lokasi: "M12 21c-5-6-7-9-7-12a7 7 0 0 1 14 0c0 3-2 6-7 12zM10 9h4",
    cerita: "M5 3h10l4 4v14H5zM8 10h8M8 14h8M8 18h5",
    kado: "M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-6-1-5-6-2-5s2 5 2 5 0-4 3-5 3 4-3 5",
    ucapan: "M3 4h18v12H10l-5 5v-5H3zM8 9h8M8 12h5"
};

// Satu jendela yang bisa digeser lewat bagian judulnya
function Jendela({ id, urutan, areaRef, handleFocus, handleClose }) {
    const dragControls = useDragControls();
    const { nama, x, y, isi: Isi } = aplikasi[id];

    return (
        <>
            <motion.div
                drag
                dragListener={false}
                dragControls={dragControls}
                dragConstraints={areaRef}
                dragMomentum={false}
                dragElastic={0.1}
                onPointerDown={() => handleFocus(id)}
                className={`absolute w-[min(82%,330px)] bg-[#e6defc] shadow-[6px_6px_0_#23194255] ${timbul}`}
                style={{ left: `${x}%`, top: `${y}%`, zIndex: urutan + 1 }}
                initial={{ scale: 0, rotate: -6 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <div
                    onPointerDown={(e) => dragControls.start(e)}
                    className="flex cursor-grab touch-none items-center justify-between bg-linear-to-r from-[#4a2bd6] to-[#b3206b] py-1 pr-1 pl-3 text-white select-none active:cursor-grabbing"
                >
                    <span className="font-pixel text-2xl leading-none">{nama}</span>
                    <button type="button" onPointerDown={(e) => e.stopPropagation()} onClick={() => handleClose(id)} aria-label={`Tutup ${nama}`} className={`grid size-8 cursor-pointer place-items-center bg-[#e6defc] font-bold text-[#231942] ${timbul}`}>X</button>
                </div>
                <div className="max-h-[52svh] overflow-y-auto p-3"><Isi /></div>
            </motion.div>
        </>
    );
}

function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto grid max-w-[480px] place-items-center overflow-hidden bg-[#231942] font-jakarta text-white"
                exit={{ scaleY: 0.004, filter: "brightness(6)" }}
                transition={{ duration: 0.45 }}
            >
                <div className="w-full px-8 text-center">
                    <motion.p className="font-pixel text-6xl leading-none text-[#d5f25a]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>{pria.panggilan[0]}+{wanita.panggilan[0]} OS</motion.p>
                    <div className="mx-auto mt-7 h-7 max-w-64 border-2 border-white p-1">
                        <motion.div className="h-full bg-[repeating-linear-gradient(90deg,#ff5da8_0_14px,transparent_14px_18px)]" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.6, ease: "linear" }} />
                    </div>
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.7 }} className={`mt-10 bg-[#e6defc] p-6 text-[#231942] ${timbul}`}>
                        <p>Pengguna terdaftar</p>
                        <p className="mt-1 font-pixel text-4xl break-words text-[#4a2bd6]">{guestName}</p>
                        <p className="mt-2">Kamu diundang ke pernikahan {pria.panggilan} &amp; {wanita.panggilan}.</p>
                        <button type="button" onClick={handleOpen} className={`mt-5 w-full text-lg ${tombol}`}>Masuk</button>
                    </motion.div>
                </div>
            </motion.div>
        </>
    );
}

function Layar() {
    const areaRef = useRef(null);
    const [terbuka, setTerbuka] = useState([]);
    const [galat, setGalat] = useState(false);

    // Membuka jendela pertama satu per satu, lalu memunculkan pesan error iseng
    useEffect(() => {
        const timeouts = [
            setTimeout(() => setTerbuka((previous) => [...previous.filter((id) => id !== "foto"), "foto"]), 500),
            setTimeout(() => setTerbuka((previous) => [...previous.filter((id) => id !== "tanggal"), "tanggal"]), 1100),
            setTimeout(() => setGalat(true), 2200)
        ];

        return () => timeouts.forEach(clearTimeout);
    }, []);

    // Membuka jendela atau memindahkannya ke paling depan
    function handleFocus(id) {
        setTerbuka((previous) => (previous.at(-1) === id ? previous : [...previous.filter((item) => item !== id), id]));
    }

    function handleClose(id) {
        setTerbuka((previous) => previous.filter((item) => item !== id));
    }

    return (
        <>
            <section className="relative flex h-svh flex-col overflow-hidden bg-[linear-gradient(180deg,#7ec8ff,#c9b5ff_55%,#ffb3dc)]">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(#ffffff55_1px,transparent_1px),linear-gradient(90deg,#ffffff55_1px,transparent_1px)] bg-size-[34px_34px]" />
                <svg viewBox="0 0 24 24" className="putar pointer-events-none absolute right-[-18%] bottom-[8%] w-[70%]" fill="#ffffff66" aria-hidden="true">
                    <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z" />
                </svg>

                <div ref={areaRef} className="relative flex-1">
                    {/* Ikon di desktop */}
                    <div className="absolute inset-x-2 bottom-3 grid grid-cols-4 gap-y-3">
                        {Object.keys(aplikasi).map((id) => (
                            <motion.button key={id} type="button" whileTap={{ scale: 0.85 }} onClick={() => handleFocus(id)} className="grid cursor-pointer place-items-center gap-1 font-bold text-[#231942]">
                                <span className={`grid size-14 place-items-center bg-[#fff6c9] ${timbul}`}>
                                    <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="#4a2bd6" strokeWidth="1.8" aria-hidden="true"><path d={ikon[id]} /></svg>
                                </span>
                                <span className="bg-white/75 px-1 text-sm">{id}</span>
                            </motion.button>
                        ))}
                    </div>

                    <AnimatePresence>
                        {terbuka.map((id, index) => <Jendela key={id} id={id} urutan={index} areaRef={areaRef} handleFocus={handleFocus} handleClose={handleClose} />)}
                    </AnimatePresence>

                    <AnimatePresence>
                        {galat && (
                            <motion.div
                                role="alertdialog"
                                aria-label="Pesan error"
                                className={`absolute inset-x-[10%] top-[30%] z-20 bg-[#e6defc] shadow-[8px_8px_0_#23194266] ${timbul}`}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1, x: [0, -10, 10, -6, 6, 0] }}
                                exit={{ scale: 0 }}
                                transition={{ duration: 0.45 }}
                            >
                                <p className="bg-[#b3206b] px-3 py-1.5 font-pixel text-2xl text-white">Error 404</p>
                                <div className="p-5 text-center">
                                    <p className="text-lg">Status <b>jomblo</b> tidak ditemukan pada {pria.panggilan} dan {wanita.panggilan}.</p>
                                    <div className="mt-4 flex justify-center gap-3">
                                        <button type="button" className={tombol} onClick={() => { setGalat(false); handleFocus("undangan"); }}>Ikut senang</button>
                                        <button type="button" className={`${tombol} bg-white`} onClick={() => { setGalat(false); handleFocus("cerita"); }}>Kok bisa?</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <footer className={`relative z-10 flex items-center gap-2 bg-[#e6defc] p-1.5 ${timbul}`}>
                    <button type="button" onClick={() => handleFocus("undangan")} className={`font-pixel text-lg ${tombol}`}>Mulai</button>
                    <p className="min-w-0 flex-1 truncate text-sm">{terbuka.length ? `${terbuka.length} jendela terbuka, geser judulnya` : "Ketuk ikon untuk membuka"}</p>
                    <span className="w-14" />
                </footer>
            </section>
        </>
    );
}

export default function Desktop() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-[#231942]"
                className="font-jakarta leading-snug text-[#231942]"
                musicClass="bg-[#231942] text-[#d5f25a]"
                musicPosition="bottom-1.5 pr-2!"
                burstColors={["#ff5da8", "#d5f25a", "#4a2bd6"]}
            >
                <Layar />
            </InvitationLayout>
        </>
    );
}
