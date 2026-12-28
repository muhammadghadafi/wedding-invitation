import { animate, motion, motionValue, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { PhotoDialog } from "./PhotoGallery";

// Kemiringan tiap lapisan tumpukan, mulai dari yang paling atas
const kemiringan = [0, 5, -6, 3];

// Satu foto di tumpukan. Hanya foto paling atas yang bisa digeser dan diketuk
function StackedPhoto({ item, x, isTop, photoClass, handleThrow, handleOpen }) {
    const rotate = useTransform(x, [-240, 240], [-16, 16]);

    // Geseran pendek: foto kembali. Geseran jauh atau cepat: foto dilempar ke belakang
    function handleDragEnd(e, info) {
        if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 400) {
            handleThrow(Math.sign(info.offset.x));
        } else {
            animate(x, 0, { type: "spring", stiffness: 300, damping: 24 });
        }
    }

    return (
        <>
            <motion.div
                tabIndex={-1}
                className={`size-full overflow-hidden ${isTop ? "cursor-grab active:cursor-grabbing" : ""} ${photoClass}`}
                style={{ x, rotate }}
                drag={isTop ? "x" : false}
                dragMomentum={false}
                onDragEnd={handleDragEnd}
                onTap={isTop ? handleOpen : undefined}
            >
                <img src={item.foto} alt="" draggable="false" className="pointer-events-none size-full object-cover select-none" style={{ objectPosition: item.posisi }} />
            </motion.div>
        </>
    );
}

// Tumpukan foto: geser foto paling atas untuk melemparnya ke belakang, ketuk untuk memperbesar
export default function PhotoStack({ photos, photoClass = "", buttonClass = "" }) {
    const dialogRef = useRef(null);
    const movingRef = useRef(false);
    const [active, setActive] = useState(0);
    const [order, setOrder] = useState(() => photos.map((_, index) => index));
    const [geser] = useState(() => photos.map(() => motionValue(0)));

    // Foto paling atas terbang keluar, lalu masuk lagi ke lapisan paling bawah
    async function handleThrow(arah = 1) {
        if (movingRef.current) {
            return;
        }

        const x = geser[order[0]];

        movingRef.current = true;
        await animate(x, arah * 340, { duration: 0.28, ease: "easeOut" });
        setOrder(([atas, ...sisa]) => [...sisa, atas]);
        animate(x, 0, { type: "spring", stiffness: 140, damping: 20 });
        movingRef.current = false;
    }

    // Mengambil lagi foto paling bawah ke atas
    function handleBack() {
        if (movingRef.current) {
            return;
        }

        const x = geser[order[order.length - 1]];

        x.set(-340);
        setOrder((previous) => [previous[previous.length - 1], ...previous.slice(0, -1)]);
        animate(x, 0, { type: "spring", stiffness: 140, damping: 20 });
    }

    function handleOpen() {
        setActive(order[0]);
        dialogRef.current.showModal();
    }

    return (
        <>
            <div
                onKeyDown={(e) => {
                    if (e.key === "ArrowRight") handleThrow(1);
                    if (e.key === "ArrowLeft") handleBack();
                }}
            >
                {/* Fokus keyboard ada di tumpukannya, jadi tidak hilang saat urutan foto berubah */}
                <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Perbesar foto: ${photos[order[0]].alt}`}
                    className="relative mx-auto mt-14 aspect-[3/4] w-[min(74%,300px)]"
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleOpen();
                        }
                    }}
                >
                    {photos.map((item, index) => {
                        const posisi = order.indexOf(index);
                        const lapisan = Math.min(posisi, 3);

                        return (
                            <motion.div
                                key={item.alt}
                                className="absolute inset-0"
                                style={{ zIndex: photos.length - posisi }}
                                initial={false}
                                animate={{ rotate: kemiringan[lapisan], scale: 1 - lapisan * 0.04, y: lapisan * -11, opacity: posisi > 3 ? 0 : 1 }}
                                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                            >
                                <StackedPhoto item={item} x={geser[index]} isTop={posisi === 0} photoClass={photoClass} handleThrow={handleThrow} handleOpen={handleOpen} />
                            </motion.div>
                        );
                    })}
                </div>

                <div className="mt-10 flex items-center justify-center gap-5">
                    <button type="button" aria-label="Foto sebelumnya" onClick={handleBack} className={`grid size-12 cursor-pointer place-items-center ${buttonClass}`}>
                        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                    </button>
                    <p className="min-w-14 text-center tabular-nums" aria-live="polite">{order[0] + 1} / {photos.length}</p>
                    <button type="button" aria-label="Foto berikutnya" onClick={() => handleThrow(1)} className={`grid size-12 cursor-pointer place-items-center ${buttonClass}`}>
                        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </div>

            <PhotoDialog dialogRef={dialogRef} photos={photos} active={active} setActive={setActive} />
        </>
    );
}
