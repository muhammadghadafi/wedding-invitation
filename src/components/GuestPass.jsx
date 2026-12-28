import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Ukuran gambar yang disimpan tamu
const lebar = 1080;
const tinggi = 1440;

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = src;
    });
}

// Ukuran huruf yang diminta, dikecilkan kalau teksnya lebih lebar dari 860px
function getFontSize(context, text, { font, size, style = "" }) {
    context.font = `${style} ${size}px ${font}`;

    return Math.min(size, (size * 860) / context.measureText(text).width);
}

// Menulis satu baris di tengah kartu
function drawText(context, text, y, { font, size, color, style = "" }) {
    context.font = `${style} ${getFontSize(context, text, { font, size, style })}px ${font}`;
    context.fillStyle = color;
    context.fillText(text, lebar / 2, y);
}

// Nama panjang dibagi dua baris, dipotong di spasi yang paling dekat ke tengah
function splitName(nama) {
    const tengah = nama.length / 2;
    const [potong] = [...nama.matchAll(/ /g)]
        .map((item) => item.index)
        .sort((a, b) => Math.abs(a - tengah) - Math.abs(b - tengah));

    return nama.length > 24 && potong ? [nama.slice(0, potong), nama.slice(potong + 1)] : [nama];
}

// Menggambar kartu di kanvas, jadi yang terlihat di layar sama persis dengan gambar yang disimpan
async function drawPass(canvas, { nama, jumlah, pasangan, judulAcara, acara, gaya }) {
    const [gambar] = await Promise.all([
        Promise.all(gaya.hiasan.map((item) => loadImage(item.src))),
        document.fonts.load(`${gaya.judul.style} 100px ${gaya.judul.font}`),
        document.fonts.load(`40px ${gaya.isi}`)
    ]);
    const context = canvas.getContext("2d");
    const isi = { font: gaya.isi, color: gaya.teks };
    const judul = { ...gaya.judul, color: gaya.aksen };
    const [baris1, baris2] = splitName(nama);

    context.clearRect(0, 0, lebar, tinggi);
    context.fillStyle = gaya.latar;
    context.fillRect(0, 0, lebar, tinggi);

    // Hiasan: gambar bunga atau rumah gadang, boleh diputar
    gaya.hiasan.forEach((item, index) => {
        context.save();
        context.translate(item.x, item.y);
        context.rotate(((item.putar || 0) * Math.PI) / 180);
        context.scale(item.cermin ? -1 : 1, 1);
        context.drawImage(gambar[index], -item.lebar / 2, -item.tinggi / 2, item.lebar, item.tinggi);
        context.restore();
    });

    // Bingkai dua garis
    context.strokeStyle = gaya.garis;
    context.lineWidth = 3;
    context.strokeRect(38, 38, lebar - 76, tinggi - 76);
    context.lineWidth = 1.5;
    context.strokeRect(54, 54, lebar - 108, tinggi - 108);

    context.textAlign = "center";
    drawText(context, "Kartu Tamu", 330, { ...isi, size: 46 });
    drawText(context, pasangan, 442, { ...judul, size: 104 });
    drawText(context, "Untuk", 562, { ...isi, size: 44 });

    if (baris2) {
        const size = Math.min(...[baris1, baris2].map((baris) => getFontSize(context, baris, { ...judul, size: 56 })));

        drawText(context, baris1, 622, { ...judul, size });
        drawText(context, baris2, 680, { ...judul, size });
    } else {
        drawText(context, nama, 662, { ...judul, size: 88 });
    }

    drawText(context, `${jumlah} orang`, 740, { ...isi, size: 48 });

    // Garis putus-putus seperti sobekan tiket
    context.setLineDash([4, 14]);
    context.lineCap = "round";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(120, 804);
    context.lineTo(lebar - 120, 804);
    context.stroke();
    context.setLineDash([]);

    drawText(context, judulAcara, 900, { ...judul, size: 64 });
    drawText(context, `${acara.hari}, ${acara.tanggal} ${acara.bulan}`, 978, { ...isi, size: 50 });
    drawText(context, acara.jam, 1042, { ...isi, size: 44 });
    drawText(context, acara.tempat, 1120, { ...isi, size: 46, style: "700" });
    drawText(context, acara.alamat, 1180, { ...isi, size: 42 });
}

// Kartu tamu setelah konfirmasi hadir. Miring mengikuti jari, dan bisa disimpan sebagai gambar
export default function GuestPass({ nama, jumlah, pasangan, judulAcara, acara, gaya, buttonClass = "" }) {
    const canvasRef = useRef(null);
    const [error, setError] = useState("");
    const posisiX = useMotionValue(0);
    const posisiY = useMotionValue(0);
    const rotateY = useSpring(useTransform(posisiX, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 16 });
    const rotateX = useSpring(useTransform(posisiY, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 16 });
    const letakKilau = useSpring(useTransform(posisiX, [-0.5, 0.5], [110, -10]), { stiffness: 150, damping: 16 });
    const terangKilau = useSpring(0, { stiffness: 150, damping: 20 });
    const kilau = useMotionTemplate`linear-gradient(115deg, transparent ${letakKilau}%, #ffffff66 calc(${letakKilau}% + 12%), transparent calc(${letakKilau}% + 26%))`;

    useEffect(() => {
        drawPass(canvasRef.current, { nama, jumlah, pasangan, judulAcara, acara, gaya })
            .catch(() => setError("Kartu belum bisa dibuat. Coba muat ulang halaman."));
    }, [nama, jumlah, pasangan, judulAcara, acara, gaya]);

    // Kartu miring dan berkilau ke arah jari atau kursor
    function handleMove(e) {
        const box = e.currentTarget.getBoundingClientRect();

        terangKilau.set(1);
        posisiX.set((e.clientX - box.left) / box.width - 0.5);
        posisiY.set((e.clientY - box.top) / box.height - 0.5);
    }

    function handleLeave() {
        terangKilau.set(0);
        posisiX.set(0);
        posisiY.set(0);
    }

    // Di HP lewat menu bagikan supaya bisa masuk galeri, di laptop langsung diunduh
    async function handleSave() {
        const blob = await new Promise((resolve) => canvasRef.current.toBlob(resolve, "image/png"));
        const file = new File([blob], "kartu-tamu.png", { type: "image/png" });

        if (window.matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
            try {
                await navigator.share({ files: [file] });
                return;
            } catch (error) {
                // Tamu menutup menu bagikan: selesai. Selain itu berarti menunya gagal, jadi gambarnya diunduh saja
                if (error.name === "AbortError") {
                    return;
                }
            }
        }

        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }

    if (error) {
        return <p role="alert" className="mt-4 text-sm">{error}</p>;
    }

    return (
        <>
            <div className="mx-auto mt-6 w-full max-w-80 perspective-distant" onPointerMove={handleMove} onPointerLeave={handleLeave}>
                <motion.div
                    initial={{ rotateY: -110, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 60, damping: 13, delay: 0.15 }}
                >
                    <motion.div style={{ rotateX, rotateY }} className="relative overflow-hidden rounded-2xl shadow-2xl">
                        <canvas
                            ref={canvasRef}
                            width={lebar}
                            height={tinggi}
                            role="img"
                            aria-label={`Kartu tamu untuk ${nama}, ${jumlah} orang. ${judulAcara} ${pasangan}, ${acara.hari} ${acara.tanggal} ${acara.bulan}, ${acara.jam}, ${acara.tempat}, ${acara.alamat}`}
                            className="block w-full"
                        />
                        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: kilau, opacity: terangKilau }} />
                    </motion.div>
                </motion.div>
            </div>
            <button type="button" onClick={handleSave} className={`mt-6 ${buttonClass}`}>Simpan gambar</button>
        </>
    );
}
