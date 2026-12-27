import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import InvitationLayout from "../components/InvitationLayout";
import Reveal from "../components/Reveal";
import { GuestCard } from "../components/Scene";
import ThemeSections from "../components/ThemeSections";
import undangan from "../constants/undangan";

const { pria, wanita } = undangan;
const tombol = "cursor-pointer border-4 border-[#14092b] bg-[#ffcf3f] px-5 py-3 font-arcade text-[#14092b] shadow-[0_5px_0_#14092b] active:translate-y-1 active:shadow-none";

// Gambar pixel: satu huruf = satu kotak warna
const warna = { k: "#2b1430", s: "#f2b48c", w: "#ffffff", b: "#3d6bff", n: "#1b2a6b", m: "#ff5d8f", p: "#ffd3e4", g: "#b9f3e6", h: "#14092b", e: "#14092b", y: "#ffcf3f", c: "#7a3d22" };
const gambar = {
    pria: ["...kkkkkk...", "..kkkkkkkk..", "..kkssssks..", "..ksessess..", "..ssssssss..", "...ssmmss...", "....ssss....", "..bbbwwbbb..", ".bbbbwwbbbb.", ".bbbbmwbbbb.", ".s.bbbbbb.s.", "...nnnnnn...", "...nn..nn...", "...nn..nn...", "..kkk..kkk.."],
    wanita: ["...yyyyyy...", "..cccccccc..", ".cccssssccc.", ".ccsessescc.", ".ccsssssscc.", ".cc.smms.cc.", ".c..ssss..c.", "...wwwwww...", "..swwwwwws..", "..s.wwww.s..", "...wwwwww...", "..wwwwwwww..", ".wwwwwwwwww.", ".wwpwwwwpww.", "wwwwwwwwwwww"],
    mantan: ["...gggggg...", "..gggggggg..", ".gggggggggg.", ".ghhgggghhg.", ".ghhgggghhg.", ".gggggggggg.", ".ggghhhhggg.", ".gggggggggg.", ".gggggggggg.", ".gg.gggg.gg.", ".g...gg...g."],
    hati: [".mm.mm.", "mpmmmmm", "mmmmmmm", ".mmmmm.", "..mmm..", "...m..."]
};

const LEBAR = 180;
const TINGGI = 220;
const TANAH = 176;
const TUJUAN = 1500;
const daftarHati = Array.from({ length: 12 }, (_, index) => ({ x: 170 + index * 108, y: TANAH - (index % 3 === 1 ? 58 : 34) }));
const daftarMantan = [300, 520, 740, 930, 1130, 1320];

function drawSprite(context, nama, x, y) {
    gambar[nama].forEach((baris, j) => [...baris].forEach((huruf, i) => {
        if (warna[huruf]) {
            context.fillStyle = warna[huruf];
            context.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
        }
    }));
}

// Kota malam di belakang, bergerak lebih lambat dari pemain
function drawBackground(context, jarak) {
    context.fillStyle = "#2a1457";
    context.fillRect(0, 0, LEBAR, TINGGI);
    context.fillStyle = "#ffffff";
    for (let i = 0; i < 34; i++) {
        context.fillRect((i * 53 + 11) % LEBAR, (i * 37) % 96, 1, 1);
    }
    context.fillStyle = "#ffcf3f";
    context.fillRect(134, 52, 18, 26);
    context.fillRect(130, 56, 26, 18);
    [[0.2, "#4a2389", 40, 70], [0.5, "#6a2fa8", 28, 42]].forEach(([laju, cat, lebar, tinggi], lapis) => {
        const geser = (jarak * laju) % (lebar * 6);

        for (let i = -1; i < 14; i++) {
            const x = Math.round(i * lebar - (geser % lebar));
            const nomor = i + Math.floor(geser / lebar);
            const t = tinggi + ((nomor * 29 + 60) % 34);

            context.fillStyle = cat;
            context.fillRect(x, TANAH - t, lebar - 3, t);
            context.fillStyle = lapis ? "#ffcf3f" : "#ff8fc0";
            for (let j = 0; j < 8; j++) {
                if ((j * 7 + nomor * 3 + 90) % 4 === 0) {
                    context.fillRect(x + 5 + (j % 2) * 10, TANAH - t + 6 + j * 7, 3, 3);
                }
            }
        }
    });
    context.fillStyle = "#2fd3a5";
    context.fillRect(0, TANAH, LEBAR, 6);
    context.fillStyle = "#157a6a";
    context.fillRect(0, TANAH + 6, LEBAR, TINGGI);
    context.fillStyle = "#0f5c55";
    for (let i = 0; i < 12; i++) {
        context.fillRect(((i * 24 - jarak) % 288 + 288) % 288 - 20, TANAH + 14 + (i % 3) * 9, 8, 3);
    }
}

function Cover({ guestName, handleOpen }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-30 mx-auto max-w-[480px] overflow-hidden bg-[#2a1457] bg-[radial-gradient(#ffffff55_1px,transparent_1.5px)] bg-size-[38px_38px] font-pixel text-2xl text-white"
                exit={{ clipPath: "circle(0% at 50% 50%)" }}
                initial={{ clipPath: "circle(120% at 50% 50%)" }}
                transition={{ duration: 0.8, ease: "easeIn" }}
            >
                <div className="flex h-full flex-col items-center justify-center px-7 text-center">
                    <h1 className="font-arcade text-4xl leading-tight text-[#ffcf3f] [text-shadow:4px_4px_0_#d42d6b]">{pria.panggilan}<br />x<br />{wanita.panggilan}</h1>
                    <p className="mt-5 text-4xl">The Wedding Game</p>
                    <GuestCard guestName={guestName} handleOpen={handleOpen} className="mt-10 w-full border-4 border-white bg-[#14092b] p-6" nameClass="text-4xl text-[#4de1c1]" sapaan="Spesial buat" buttonClass={tombol}>
                        <p className="mb-2 font-arcade text-base text-[#ff9dbd]">Player 1</p>
                    </GuestCard>
                </div>
            </motion.div>
        </>
    );
}

// Permainan: ketuk untuk melompat sampai bertemu pasangannya
function Permainan({ handleWin }) {
    const canvasRef = useRef(null);
    const gameRef = useRef({ jarak: 0, y: 0, vy: 0, lompat: 0, kena: 0, hati: [] });
    const [status, setStatus] = useState("siap");
    const [skor, setSkor] = useState(0);
    const [pesan, setPesan] = useState("");

    useEffect(() => {
        const context = canvasRef.current.getContext("2d");
        const game = gameRef.current;
        let frame = 0;
        let sebelumnya = 0;

        function draw() {
            const putriX = TUJUAN + 46 - game.jarak;

            drawBackground(context, game.jarak);
            daftarHati.forEach((hati, index) => {
                if (!game.hati.includes(index)) {
                    drawSprite(context, "hati", hati.x - game.jarak, hati.y + Math.sin(sebelumnya / 250 + index) * 2);
                }
            });
            daftarMantan.forEach((x) => drawSprite(context, "mantan", x - game.jarak, TANAH - 12 + Math.sin(sebelumnya / 180 + x) * 1.5));
            drawSprite(context, "wanita", putriX, TANAH - 15);

            if (game.kena <= 0 || Math.floor(game.kena * 12) % 2 === 0) {
                drawSprite(context, "pria", 34, TANAH - 15 + game.y - (game.y === 0 && status === "main" ? Math.floor(sebelumnya / 110) % 2 : 0));
            }

            if (status === "menang") {
                drawSprite(context, "hati", 53, TANAH - 30 + Math.sin(sebelumnya / 200) * 3);
            }
        }

        function loop(waktu) {
            const dt = Math.min((waktu - (sebelumnya || waktu)) / 1000, 0.05);

            sebelumnya = waktu;

            if (status === "main") {
                game.kena -= dt;
                game.jarak = Math.min(TUJUAN, game.jarak + (game.kena > 0 ? 34 : 74) * dt);
                game.vy += 460 * dt;
                game.y += game.vy * dt;

                if (game.y >= 0) {
                    game.y = 0;
                    game.vy = 0;
                    game.lompat = 0;
                }

                daftarHati.forEach((hati, index) => {
                    const x = hati.x - game.jarak;

                    if (!game.hati.includes(index) && x < 46 && x > 27 && Math.abs(hati.y + 3 - (TANAH - 8 + game.y)) < 15) {
                        game.hati.push(index);
                        setSkor(game.hati.length);
                    }
                });

                daftarMantan.forEach((posisi) => {
                    const x = posisi - game.jarak;

                    if (game.kena < -0.8 && x < 43 && x > 25 && game.y > -9) {
                        game.kena = 0.9;
                        setPesan("Aduh, ketabrak mantan!");
                        setTimeout(() => setPesan(""), 1400);
                    }
                });

                if (game.jarak >= TUJUAN) {
                    game.y = 0;
                    setStatus("menang");
                }
            }

            draw();
            frame = requestAnimationFrame(loop);
        }

        frame = requestAnimationFrame(loop);

        return () => cancelAnimationFrame(frame);
    }, [status]);

    // Mulai bermain atau melompat, maksimal dua kali di udara
    function handleJump() {
        const game = gameRef.current;

        if (status === "siap") {
            setStatus("main");
        } else if (status === "main" && game.lompat < 2) {
            game.vy = -178;
            game.lompat += 1;
        }
    }

    return (
        <>
            <section className="flex min-h-svh flex-col bg-[#14092b] p-4 text-white">
                <div className="flex justify-between gap-3 font-arcade text-[#ffcf3f]"><span>Hati {skor}/{daftarHati.length}</span><span className="text-[#4de1c1]">Level 1</span></div>
                <button type="button" onPointerDown={handleJump} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); handleJump(); } }} aria-label="Ketuk untuk melompat" className="relative mt-3 block w-full cursor-pointer touch-manipulation overflow-hidden border-4 border-white select-none">
                    <canvas ref={canvasRef} width={LEBAR} height={TINGGI} className="block w-full" style={{ imageRendering: "pixelated" }} />
                    {status === "siap" && (
                        <span className="absolute inset-0 grid place-content-center gap-3 bg-[#14092b]/70 px-4">
                            <span className="text-3xl">Bantu {pria.panggilan} ketemu {wanita.panggilan}</span>
                            <span className="napas font-arcade text-[#ffcf3f]">Ketuk untuk mulai</span>
                        </span>
                    )}
                    {pesan && <span className="absolute inset-x-0 top-6 text-2xl text-[#b9f3e6]">{pesan}</span>}
                    {status === "menang" && (
                        <motion.span className="absolute inset-x-0 top-8 font-arcade text-3xl leading-tight text-[#ffcf3f] [text-shadow:3px_3px_0_#d42d6b]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 12 }}>
                            Kita<br />nikah!
                        </motion.span>
                    )}
                </button>
                <div className="flex flex-1 flex-col items-center justify-center py-5 text-center">
                    {status === "menang" ? (
                        <>
                            <p>{skor === daftarHati.length ? "Sempurna! Semua hati terkumpul." : `Kamu dapat ${skor} hati.`} Level berikutnya: datang ke nikahan kami.</p>
                            <button type="button" onClick={handleWin} className={`mt-4 ${tombol}`}>Buka hadiahnya</button>
                        </>
                    ) : (
                        <>
                            <p>Ketuk untuk lompat, ketuk lagi di udara untuk lompat lebih tinggi. Hantu itu mantan, jangan ditabrak.</p>
                            <button type="button" onClick={handleWin} className="mt-3 cursor-pointer py-2 underline underline-offset-4">Lewati aja</button>
                        </>
                    )}
                </div>
            </section>
        </>
    );
}

const tema = {
    terang: { kotak: "[--judul:#b81f58] bg-[#fff3d6] text-[#2b1430]", tepi: "text-[#fff3d6]" },
    gelap: { kotak: "[--judul:#ff9dbd] bg-[#2a1457] text-white", tepi: "text-[#2a1457]" },
    // Tepi bertangga seperti pixel
    Tepi: ({ className }) => (
        <svg viewBox="0 0 400 24" preserveAspectRatio="none" className={`h-6 w-full ${className}`} aria-hidden="true">
            <path d={`M0 24${Array.from({ length: 10 }, (_, i) => `V16H${i * 40 + 8}V8H${i * 40 + 16}V0H${i * 40 + 24}V8H${i * 40 + 32}V16H${i * 40 + 40}`).join("")}V24Z`} fill="currentColor" />
        </svg>
    ),
    Lambang: ({ children }) => {
        const nama = children === pria.panggilan[0] ? "pria" : "wanita";

        return (
            <svg viewBox="-1 -2 14 18" className="apung mx-auto h-40" shapeRendering="crispEdges" aria-hidden="true">
                {gambar[nama].flatMap((baris, j) => [...baris].map((huruf, i) => warna[huruf] && <rect key={`${i}-${j}`} x={i} y={j} width="1.02" height="1.02" fill={nama === "wanita" && huruf === "w" ? "#ffb3cf" : warna[huruf]} />))}
            </svg>
        );
    },
    gosok: ["#4de1c1", "#14092b"],
    judul: "font-arcade text-3xl! text-(--judul)",
    nama: "font-arcade text-2xl! text-[#5b2bb5]",
    bingkai: "border-8 border-[#14092b]",
    kotakAngka: "border-4 border-white bg-[#14092b]",
    kartu: "border-4 border-[#14092b] bg-[#fff3d6] py-8 text-[#2b1430] shadow-[8px_8px_0_#14092b]",
    tombol,
    cerita: "kartu",
    kartuCerita: "border-4 border-[#14092b] bg-white shadow-[6px_6px_0_#ff5d8f]",
    galeri: "mosaik",
    foto: "border-4 border-[#14092b]",
    input: "border-4 border-[#14092b] bg-white",
    ucapan: "border-4 border-[#14092b] bg-white px-4 py-3"
};

function Layar() {
    const [menang, setMenang] = useState(false);

    function handleWin() {
        setMenang(true);
        window.scrollTo(0, 0);
    }

    if (!menang) {
        return <Permainan handleWin={handleWin} />;
    }

    return (
        <>
            <section className="relative bg-[#2a1457] bg-[radial-gradient(#ffffff55_1px,transparent_1.5px)] bg-size-[38px_38px] px-6 pt-16 pb-28 text-center text-white">
                <Reveal from="zoom">
                    <p className="font-arcade text-[#4de1c1]">Quest baru terbuka</p>
                    <h2 className="mt-4 font-arcade text-4xl leading-tight text-[#ffcf3f] [text-shadow:4px_4px_0_#d42d6b]">{pria.panggilan}<br />&amp;<br />{wanita.panggilan}</h2>
                    <p className="mt-6 text-2xl">Misi: hadir, makan enak, dan foto bareng pengantin.</p>
                </Reveal>
            </section>
            <ThemeSections tema={tema} />
        </>
    );
}

export default function Game() {
    return (
        <>
            <InvitationLayout
                title={`Undangan ${pria.panggilan} & ${wanita.panggilan}`}
                cover={Cover}
                outerClass="bg-[#14092b]"
                className="bg-[#14092b] font-pixel text-2xl leading-tight"
                musicClass="border-4 border-[#14092b] bg-[#4de1c1] text-[#14092b]"
                burstColors={["#ff5d8f", "#ffcf3f", "#4de1c1"]}
            >
                <Layar />
            </InvitationLayout>
        </>
    );
}
