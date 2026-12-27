import { motion } from "motion/react";
import { useState } from "react";
import CopyButton from "./CopyButton";

const halus = [0.22, 1, 0.36, 1];

// Amplop digital: ketuk untuk membuka, lalu kartu rekening keluar
export default function Envelope({ rekening, alamatKado, warna, cardClass = "", numberClass = "", buttonClass = "" }) {
    const [opened, setOpened] = useState(false);

    return (
        <>
            <div className="relative mx-auto mt-8 max-w-80">
                <motion.div
                    className={`relative z-10 mx-5 overflow-hidden text-center ${cardClass}`}
                    initial={false}
                    animate={{ height: opened ? "auto" : 0, opacity: opened ? 1 : 0 }}
                    transition={{ duration: 0.9, delay: opened ? 0.35 : 0, ease: halus }}
                    inert={!opened}
                >
                    <div className="px-4 pt-7 pb-14">
                        {rekening.map((item) => (
                            <div key={item.bank} className="border-b border-current/20 pb-5 not-first:pt-5">
                                <p>{item.bank}</p>
                                <p className={`mt-1 text-2xl ${numberClass}`}>{item.nomor}</p>
                                <p className="mb-3">a.n. {item.atasNama}</p>
                                <CopyButton text={item.nomor} className={buttonClass} />
                            </div>
                        ))}
                        {alamatKado && (
                            <div className="pt-5">
                                <p className="font-bold">Alamat kirim kado</p>
                                <p className="mt-1 mb-3">{alamatKado}</p>
                                <CopyButton text={alamatKado} label="Salin alamat" className={buttonClass} />
                            </div>
                        )}
                    </div>
                </motion.div>

                <button
                    type="button"
                    onClick={() => setOpened(!opened)}
                    aria-expanded={opened}
                    className={`relative block w-full cursor-pointer ${opened ? "z-20 -mt-8" : "napas"}`}
                >
                    <svg viewBox="0 0 320 200" className="w-full overflow-visible drop-shadow-lg" aria-hidden="true">
                        <rect width="320" height="200" rx="10" fill={warna.badan} />
                        <path d="M0 196L130 92h60l130 104" fill="none" stroke={warna.garis} strokeWidth="1.5" />
                        <motion.g initial={false} animate={{ scaleY: opened ? 0.12 : 1 }} transition={{ duration: 0.5 }} style={{ transformOrigin: "160px 0px" }}>
                            <path d="M4 0h312c5 0 6 5 2 8L172 122c-8 6-16 6-24 0L2 8C-2 5-1 0 4 0z" fill={warna.tutup} stroke={warna.garis} strokeWidth="1.5" />
                        </motion.g>
                        <motion.g initial={false} animate={{ scale: opened ? 0 : 1 }} style={{ transformOrigin: "160px 112px" }}>
                            <circle cx="160" cy="112" r="25" fill={warna.garis} />
                            <path d="M160 125l-11-11c-7-8 4-17 11-8 7-9 18 0 11 8z" fill={warna.tutup} />
                        </motion.g>
                    </svg>
                    <span className="mt-3 block py-1 underline underline-offset-4">{opened ? "Tutup amplop" : "Ketuk untuk buka amplop"}</span>
                </button>
            </div>
        </>
    );
}
