import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import bukit from "../assets/floral/bukit.webp";
import bunga1 from "../assets/floral/bunga-1.webp";
import bunga2 from "../assets/floral/bunga-2.webp";
import bunga3 from "../assets/floral/bunga-3.webp";
import rangkaian from "../assets/floral/rangkaian.webp";
import ranting from "../assets/floral/ranting.webp";
import undangan from "../constants/undangan";
import Butterfly from "./Butterfly";
import PhotoSlideshow from "./PhotoSlideshow";

const { pria, wanita } = undangan;
const gambarBunga = [bunga1, bunga2, bunga3];
const halus = [0.22, 1, 0.36, 1];

// Posisi bunga melingkari foto, mulai dari bawah lalu naik ke dua sisi
const lingkaran = Array.from({ length: 18 }, (_, index) => {
    const urutan = Math.ceil(index / 2);
    const langkah = urutan * (index % 2 ? 1 : -1);
    const sudut = ((90 + langkah * 20) * Math.PI) / 180;

    return {
        id: index,
        kiri: 50 + 52 * Math.cos(sudut),
        atas: 50 + 51 * Math.sin(sudut),
        arah: 180 + langkah * 20,
        lebar: [38, 27, 32, 25][urutan % 4],
        gambar: gambarBunga[urutan % 3],
        berdaun: urutan > 0 && urutan % 2 === 0,
        delay: 1.3 + index * 0.11
    };
});

// Adegan pembuka: bunga mekar satu per satu melingkari foto
export default function FloralScene({ photos }) {
    const sceneRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end start"] });
    const geserBukit = useTransform(scrollYProgress, [0, 1], [0, 160]);
    const geserFoto = useTransform(scrollYProgress, [0, 1], [0, 90]);

    return (
        <>
            <section ref={sceneRef} className="relative h-svh min-h-[720px] overflow-hidden bg-linear-to-b from-[#dfeae4] via-kertas to-kelopak text-center">
                {/* Bukit */}
                <motion.div style={{ y: geserBukit }} className="absolute -bottom-[6%] left-[-20%] w-[140%]">
                    <motion.img
                        src={bukit}
                        alt=""
                        className="w-full opacity-70"
                        initial={{ y: 240 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 2, delay: 0.5, ease: halus }}
                    />
                </motion.div>

                {/* Foto dan lingkaran bunga */}
                <motion.div style={{ y: geserFoto }} className="absolute inset-x-0 top-[10%]">
                    <div className="relative mx-auto aspect-[3/4] h-[46svh] min-h-[330px]">
                        {lingkaran.filter((item) => item.berdaun).map((item) => (
                            <div
                                key={item.id}
                                className="absolute w-[19%] origin-bottom -translate-x-1/2 -translate-y-full"
                                style={{ left: `${item.kiri}%`, top: `${item.atas}%`, rotate: `${item.arah}deg` }}
                            >
                                <motion.div
                                    className="origin-bottom"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 1.4, delay: item.delay + 0.2, ease: halus }}
                                >
                                    <img src={ranting} alt="" className="ayun origin-bottom" style={{ animationDelay: `${-item.id * 0.7}s` }} />
                                </motion.div>
                            </div>
                        ))}
                        <motion.div
                            className="absolute inset-0 overflow-hidden rounded-full bg-kelopak"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.5, delay: 0.7, ease: halus }}
                        >
                            <PhotoSlideshow photos={photos} />
                        </motion.div>
                        {lingkaran.map((item) => (
                            <div
                                key={item.id}
                                className="absolute aspect-square -translate-1/2"
                                style={{ left: `${item.kiri}%`, top: `${item.atas}%`, width: `${item.lebar}%` }}
                            >
                                <motion.div
                                    initial={{ scale: 0, rotate: -140 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: "spring", stiffness: 70, damping: 11, delay: item.delay }}
                                >
                                    <img src={item.gambar} alt="" className="napas" style={{ animationDelay: `${-item.id * 0.5}s` }} />
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Nama seperti sedang ditulis */}
                <div className="absolute inset-x-0 top-[68%]">
                    <motion.h2
                        className="px-4 py-3 font-parisienne text-5xl whitespace-nowrap text-hutan"
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 2.2, delay: 2.8, ease: "easeInOut" }}
                    >
                        {pria.panggilan} &amp; {wanita.panggilan}
                    </motion.h2>
                    <motion.p
                        className="font-gilda text-2xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 4.4 }}
                    >
                        {undangan.tanggal}
                    </motion.p>
                </div>

                <motion.img
                    src={rangkaian}
                    alt=""
                    className="absolute -bottom-[7%] left-[-10%] w-[120%] max-w-none"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.6, delay: 2.2, ease: halus }}
                />

                <Butterfly color="#e2a08f" edge="#7a4a42" size={60} x={["6%", "74%", "58%"]} y={["60%", "8%", "66%"]} delay={3.6} />
                <Butterfly color="#b9a3cf" edge="#5d4a72" size={44} x={["86%", "20%", "4%"]} y={["16%", "4%", "42%"]} duration={12} delay={4.2} />
            </section>
        </>
    );
}
