import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import bunga from "../assets/adat/bunga.webp";
import gunung from "../assets/adat/gunung.webp";
import kelapa from "../assets/adat/kelapa.webp";
import rumah from "../assets/adat/rumah.webp";
import undangan from "../constants/undangan";
import Butterfly from "./Butterfly";
import { SongketBand } from "./Songket";

const { pria, wanita } = undangan;
const halus = [0.22, 1, 0.36, 1];

// Adegan pembuka: gunung, rumah gadang, kelapa, dan bunga muncul bergantian
export default function AdatScene() {
    const sceneRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end start"] });

    // Lapisan belakang bergerak lebih lambat supaya terasa dalam
    const geserJauh = useTransform(scrollYProgress, [0, 1], [0, 260]);
    const geserTengah = useTransform(scrollYProgress, [0, 1], [0, 130]);
    const geserNama = useTransform(scrollYProgress, [0, 1], [0, 320]);

    return (
        <>
            <section
                ref={sceneRef}
                className="relative h-svh min-h-[660px] overflow-hidden bg-linear-to-b from-[#26060c] via-[#7d2230] via-45% to-[#eba566] to-72% text-center"
            >
                {/* Matahari */}
                <motion.div style={{ y: geserJauh }} className="absolute inset-x-0 bottom-[33%]">
                    <motion.div
                        className="mx-auto size-60 rounded-full bg-[#ffd58a] shadow-[0_0_110px_45px_#ffb65e99]"
                        initial={{ y: 260, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 2.6, delay: 0.5, ease: halus }}
                    />
                </motion.div>

                {/* Gunung */}
                <motion.div style={{ y: geserJauh }} className="absolute bottom-[10%] left-[-20%] w-[140%]">
                    <motion.img
                        src={gunung}
                        alt=""
                        className="w-full"
                        initial={{ y: 200, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.8, delay: 0.9, ease: halus }}
                    />
                </motion.div>
                <div className="absolute inset-x-0 bottom-0 h-[24%] bg-linear-to-t from-marun-tua via-marun-tua to-transparent" />

                {/* Rumah gadang */}
                <motion.div style={{ y: geserTengah }} className="absolute inset-x-[3%] bottom-[15%]">
                    <motion.img
                        src={rumah}
                        alt="Ilustrasi rumah gadang"
                        className="w-full"
                        initial={{ y: 220, scale: 0.85, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        transition={{ duration: 1.7, delay: 1.5, ease: halus }}
                    />
                </motion.div>

                {/* Pohon kelapa kiri dan kanan */}
                {["kiri", "kanan"].map((sisi) => (
                    <motion.div
                        key={sisi}
                        className={`absolute bottom-[4%] h-[56%] ${sisi === "kiri" ? "-left-[25%]" : "-right-[25%]"}`}
                        initial={{ x: sisi === "kiri" ? -220 : 220, rotate: sisi === "kiri" ? -25 : 25 }}
                        animate={{ x: 0, rotate: 0 }}
                        transition={{ duration: 1.8, delay: sisi === "kiri" ? 2 : 2.2, ease: halus }}
                    >
                        <div className={`h-full ${sisi === "kanan" ? "-scale-x-100" : ""}`}>
                            <img src={kelapa} alt="" className="ayun h-full max-w-none origin-bottom" />
                        </div>
                    </motion.div>
                ))}

                {/* Bunga paling depan */}
                <motion.img
                    src={bunga}
                    alt=""
                    className="absolute -bottom-1 left-[-15%] w-[130%] max-w-none"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.6, delay: 2.6, ease: halus }}
                />

                <Butterfly color="#c8323c" edge="#2f080f" size={64} x={["8%", "62%", "78%"]} y={["52%", "38%", "60%"]} delay={3.4} />
                <Butterfly color="#f0b04e" edge="#4b0f19" size={46} x={["84%", "40%", "12%"]} y={["72%", "62%", "44%"]} duration={11} delay={3.9} />

                {/* Nama mempelai */}
                <motion.div style={{ y: geserNama }} className="absolute inset-x-0 top-[13%]">
                    {[
                        <p key="pengantar">Kami akan menikah</p>,
                        <h2 key="nama" className="mt-1 font-marcellus text-[3.4rem] leading-tight">
                            <span className="kilau">{pria.panggilan} &amp; {wanita.panggilan}</span>
                        </h2>,
                        <p key="tanggal" className="mt-1 text-2xl">{undangan.tanggal}</p>
                    ].map((isi, index) => (
                        <motion.div
                            key={isi.key}
                            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1.2, delay: 3 + index * 0.3 }}
                        >
                            {isi}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Pita songket turun dari atas */}
                <motion.div
                    className="absolute inset-x-0 top-0 bg-linear-to-b from-marun-tua to-transparent"
                    initial={{ y: "-100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.2, delay: 1.2, ease: halus }}
                >
                    <SongketBand className="text-emas" />
                </motion.div>
            </section>
        </>
    );
}
