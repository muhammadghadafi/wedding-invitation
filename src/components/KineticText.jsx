import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Huruf muncul satu per satu dari bawah
export function RisingText({ text, delay = 0, inView = false }) {
    const target = { y: "0%", rotate: 0 };

    return (
        <>
            <motion.span
                className="inline-flex overflow-hidden pt-[0.12em] pb-[0.06em]"
                initial="awal"
                {...(inView ? { whileInView: "tampil", viewport: { once: true } } : { animate: "tampil" })}
                transition={{ staggerChildren: 0.07, delayChildren: delay }}
                aria-label={text}
                role="text"
            >
                {[...text].map((letter, index) => (
                    <motion.span
                        key={index}
                        aria-hidden="true"
                        className="inline-block origin-bottom-left"
                        variants={{ awal: { y: "115%", rotate: 14 }, tampil: target }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {letter}
                    </motion.span>
                ))}
            </motion.span>
        </>
    );
}

function Word({ word, progress, range }) {
    const opacity = useTransform(progress, range, [0.15, 1]);

    return (
        <>
            <motion.span style={{ opacity }}>{word} </motion.span>
        </>
    );
}

// Kata menyala mengikuti scroll
export function ScrollText({ text, className }) {
    const textRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.5"] });
    const words = text.split(" ");

    return (
        <>
            <p ref={textRef} className={className}>
                {words.map((word, index) => (
                    <Word key={index} word={word} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]} />
                ))}
            </p>
        </>
    );
}

// Tulisan besar yang berjalan terus
export function Marquee({ text, className = "" }) {
    return (
        <>
            <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
                <div className="jalan inline-block">
                    {Array.from({ length: 6 }, (_, index) => <span key={index} className="pr-[0.35em]">{text}</span>)}
                </div>
            </div>
        </>
    );
}
