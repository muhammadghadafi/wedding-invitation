import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import sudutHijau from "../assets/wanita/sudut-hijau.webp";
import CopyButton from "../components/CopyButton";
import HeroEnvelope from "../components/HeroEnvelope";
import Particles from "../components/Particles";
import { SongketField, SongketLengkung } from "../components/Songket";
import ThemeCarousel from "../components/ThemeCarousel";

// Warna panggung mengikuti undangan yang dipilih
const panggung = {
    wanita: {
        nama: "Pihak wanita",
        ket: "Taman hijau",
        partikel: "daun",
        warna: { "--latar": "radial-gradient(circle at 70% 38%, #5f8050, #33492a 48%, #1b2916 85%)", "--dasar": "#1b2916", "--aksen": "#d9f24f", "--teks": "#f1f5e6" }
    },
    pria: {
        nama: "Pihak pria",
        ket: "Adat Minang",
        partikel: "kelopakEmas",
        warna: { "--latar": "radial-gradient(circle at 70% 38%, #a02c22, #5c1616 48%, #240b0b 85%)", "--dasar": "#240b0b", "--aksen": "#f6cf6b", "--teks": "#f8edd8" }
    }
};

// Halaman depan: ketik nama, buka amplopnya, atau pilih tema lain
export default function Home() {
    const navigate = useNavigate();
    const reducedMotion = useReducedMotion();
    const [nama, setNama] = useState("");
    const [pihak, setPihak] = useState("wanita");
    const [membuka, setMembuka] = useState(false);
    const link = `/${pihak}${nama.trim() ? `?to=${encodeURIComponent(nama.trim())}` : ""}`;

    useEffect(() => {
        document.title = "Undangan Pernikahan Digital";

        // Kembali dari sebuah tema (link berakhiran #nama-tema): langsung ke raknya. Selain itu mulai dari atas
        if (window.location.hash) {
            document.getElementById("tema").scrollIntoView({ behavior: "instant" });
        } else {
            window.scrollTo({ top: 0, behavior: "instant" });
        }

        // Undangannya dimuat lebih dulu, supaya langsung tampil setelah amplop terbuka
        import("./VersiWanita");
        import("./VersiPria");
    }, []);

    // Tombol kembali ditekan saat undangan masih dimuat: halaman depan dimulai lagi dari awal
    useEffect(() => {
        if (!membuka) {
            return;
        }

        function handleBack() {
            window.location.reload();
        }

        window.addEventListener("popstate", handleBack);

        return () => window.removeEventListener("popstate", handleBack);
    }, [membuka]);

    // Membuka amplop, lalu pindah ke undangan setelah adegannya selesai
    function handleSubmit(e) {
        e.preventDefault();

        if (reducedMotion) {
            navigate(link);
            return;
        }

        document.activeElement?.blur();
        setMembuka(true);
    }

    return (
        <>
            <main className="overflow-x-clip font-outfit">
                <section className="relative isolate z-10 text-(--teks) [--tutup:max(4rem,9vw)]" style={panggung[pihak].warna}>
                    {/* Latar panggung */}
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={pihak}
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 overflow-hidden"
                            style={{ ...panggung[pihak].warna, background: "var(--latar)" }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            {pihak === "wanita"
                                ? (
                                    <>
                                        <img src={sudutHijau} alt="" className="absolute -top-10 -right-16 w-[min(70vw,34rem)] rotate-90 opacity-25" />
                                        <img src={sudutHijau} alt="" className="absolute -bottom-10 -left-16 w-[min(70vw,34rem)] -rotate-90 opacity-25" />
                                    </>
                                )
                                : (
                                    <>
                                        <SongketField className="text-songket/10" />
                                        <SongketLengkung className="absolute inset-x-0 top-0 text-songket" />
                                    </>
                                )}
                            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-(--dasar) to-transparent" />
                        </motion.div>
                    </AnimatePresence>
                    <Particles key={panggung[pihak].partikel} type={panggung[pihak].partikel} full className="absolute inset-0 -z-10 h-full" />

                    {/* Tinggi layar dikurangi tutup amplop, supaya segelnya ikut terlihat di layar pertama */}
                    <div className="mx-auto grid min-h-[calc(100svh-var(--tutup)-2rem)] max-w-[86rem] grid-cols-1 content-center gap-x-16 gap-y-5 px-5 pt-15 pb-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_auto] lg:px-12 lg:pt-10">
                        <motion.h1 animate={{ opacity: membuka ? 0 : 1 }} className="font-bagel text-[min(10.8vw,3.6rem)] leading-[0.88] text-(--aksen) lg:self-end lg:text-[clamp(3rem,min(5.6vw,10svh),5.75rem)]">
                            Undangan yang nggak ngebosenin
                        </motion.h1>

                        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                            <HeroEnvelope nama={nama.trimStart()} pihak={pihak} membuka={membuka} handleSelesai={() => navigate(link)} />
                        </div>

                        <motion.form animate={{ opacity: membuka ? 0 : 1 }} inert={membuka} onSubmit={handleSubmit} className="lg:self-start">
                            <p className="hidden text-xl lg:block">Ketik namamu, lalu buka amplopnya.</p>
                            <label className="block lg:mt-6">
                                Nama kamu
                                <input
                                    value={nama}
                                    maxLength={40}
                                    autoComplete="name"
                                    placeholder="Budi Santoso"
                                    onChange={(e) => setNama(e.target.value)}
                                    className="mt-1 w-full border-b-2 border-(--aksen) bg-transparent py-2 text-3xl font-bold outline-none! placeholder:font-normal placeholder:text-(--teks)/45 focus-visible:shadow-[0_3px_0_var(--aksen)]"
                                />
                            </label>

                            <fieldset className="mt-4 lg:mt-5">
                                <legend>Undangan dari</legend>
                                <div className="mt-1.5 grid grid-cols-2 gap-3">
                                    {Object.entries(panggung).map(([id, item]) => (
                                        <label key={id} className="cursor-pointer rounded-2xl border-2 border-(--teks)/35 px-4 py-2.5 leading-tight transition-colors has-checked:border-(--aksen) has-checked:text-(--aksen) has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
                                            <input type="radio" name="pihak" className="sr-only" checked={pihak === id} onChange={() => setPihak(id)} />
                                            <span className="block text-lg font-bold">{item.nama}</span>
                                            <span className="hidden text-sm sm:block">{item.ket}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <button type="submit" className="mt-4 w-full cursor-pointer rounded-full bg-(--aksen) px-8 py-3.5 text-xl font-bold text-(--dasar) transition-transform hover:scale-[1.02] active:scale-[0.98] lg:mt-5 lg:py-4">Buka amplop</button>

                            {/* Link yang dikirim ke tamu ini */}
                            <div className="mt-3 flex items-center gap-3 text-sm">
                                <span className="min-w-0 flex-1 truncate" title={`${window.location.host}${link}`}>{window.location.host}{link}</span>
                                <CopyButton text={`${window.location.origin}${link}`} label="Salin link" className="shrink-0 cursor-pointer py-2 underline underline-offset-4" />
                            </div>
                        </motion.form>
                    </div>

                    {/* Tepi bawah panggung berbentuk tutup amplop, segelnya jadi tombol ke rak tema */}
                    <div className="absolute inset-x-0 top-full -mt-px">
                        <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" className="block h-(--tutup) w-full drop-shadow-[0_10px_18px_#0005]"><path d="M0 0H100L51.500 9.550Q50 10.100 48.500 9.550Z" fill="var(--dasar)" /></svg>
                        <button type="button" aria-label="Lihat 12 tema lain" onClick={() => document.getElementById("tema").scrollIntoView()} className="absolute bottom-0 left-1/2 grid size-20 -translate-x-1/2 translate-y-1/3 cursor-pointer place-items-center rounded-[48%_52%_55%_45%/53%_47%_53%_47%] bg-(--aksen) text-(--dasar) shadow-[inset_0_0_0_6px_#0001,inset_0_0_14px_6px_#0002,0_8px_18px_#0006] transition-transform hover:scale-110 active:scale-95">
                            <svg viewBox="0 0 24 24" className="apung size-8" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                        </button>
                    </div>
                </section>

                <ThemeCarousel />

                <footer className="bg-[#111] px-5 py-14 text-[#f1f5e6] sm:px-12">
                    <div className="mx-auto grid max-w-[86rem] gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
                        <div className="max-w-xl">
                            <p className="text-xl leading-snug">Dibuat dengan React, Tailwind CSS, dan Motion. Ucapan dan konfirmasi tamu bisa disimpan ke Google Sheets, tanpa server sendiri.</p>
                            <p className="mt-4 text-sm opacity-75">Semua nama, alamat, dan nomor rekening di sini hanya karangan. Foto dari Unsplash.</p>
                        </div>
                        <a href="https://github.com/muhammadghadafi/wedding-invitation" target="_blank" rel="noopener noreferrer" className="w-fit rounded-full border-2 border-current px-7 py-3 text-lg font-bold transition-colors hover:bg-[#d9f24f] hover:text-[#111]">Lihat kodenya di GitHub</a>
                    </div>
                </footer>
            </main>
        </>
    );
}
