import { useEffect } from "react";
import { Link } from "react-router";
import daftarTema from "../constants/tema";

const pratinjau = import.meta.glob("../assets/pratinjau/*.webp", { eager: true, import: "default" });
const kelompok = [
    { judul: "Bisa dimainkan", ket: "Tamu ikut mengetuk, menggeser, dan memilih.", tema: daftarTema.filter((tema) => tema.main) },
    { judul: "Adegan bergerak", ket: "Buka, lalu lihat adegannya tersusun.", tema: daftarTema.filter((tema) => !tema.main) }
];

// Halaman memilih tema
export default function Home() {
    useEffect(() => {
        document.title = "Contoh Tema Undangan";
    }, []);

    return (
        <>
            <main className="min-h-svh bg-[#d9f24f] px-4 py-12 font-outfit text-[#1b1b1b] sm:px-8">
                <div className="mx-auto max-w-5xl">
                    <h1 className="font-bagel text-6xl leading-[0.9] sm:text-8xl">Undangan yang nggak ngebosenin</h1>
                    <p className="mt-5 max-w-xl text-lg">Pilih satu, coba mainkan. Nama, foto, dan lagunya masih contoh.</p>

                    {kelompok.map((item) => (
                        <section key={item.judul} className="mt-14">
                            <h2 className="font-bagel text-3xl sm:text-4xl">{item.judul}</h2>
                            <p className="text-lg">{item.ket}</p>
                            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-8">
                                {item.tema.map((tema) => (
                                    <Link key={tema.path} to={`/${tema.path}`} className="group">
                                        <div className="overflow-hidden rounded-3xl border-3 border-[#1b1b1b] bg-white transition-transform duration-300 group-hover:-rotate-2 group-active:scale-95">
                                            <img
                                                src={pratinjau[`../assets/pratinjau/${tema.path}.webp`]}
                                                alt={`Tampilan tema ${tema.nama}`}
                                                width="390"
                                                height="700"
                                                loading="lazy"
                                                className="h-auto w-full"
                                            />
                                        </div>
                                        <h3 className="mt-3 text-lg leading-snug font-bold">{daftarTema.indexOf(tema) + 1}. {tema.nama}</h3>
                                        <p className="leading-snug">{tema.ket}</p>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </main>
        </>
    );
}
