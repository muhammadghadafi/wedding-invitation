import { useRef, useState } from "react";
import Reveal from "./Reveal";

const tombol = "grid size-12 cursor-pointer place-items-center rounded-full bg-white/15 text-white hover:bg-white/30";

// Foto ukuran besar. Dibuka lewat dialogRef.current.showModal(), dipakai galeri dan tumpukan foto
export function PhotoDialog({ dialogRef, photos, active, setActive }) {
    // Pindah foto, kembali ke awal kalau sudah habis
    function handleMove(step) {
        setActive((previous) => (previous + step + photos.length) % photos.length);
    }

    return (
        <>
            <dialog
                ref={dialogRef}
                aria-label="Foto ukuran besar"
                className="m-0 h-dvh max-h-none w-full max-w-none bg-black/95 backdrop:bg-transparent"
                onClick={(e) => {
                    e.stopPropagation();
                    if (e.target === e.currentTarget) {
                        dialogRef.current.close();
                    }
                }}
                onKeyDown={(e) => {
                    if (e.key === "ArrowRight") handleMove(1);
                    if (e.key === "ArrowLeft") handleMove(-1);
                }}
            >
                <img src={photos[active].foto} alt={photos[active].alt} className="pointer-events-none absolute inset-x-0 top-[6dvh] mx-auto h-[76dvh] w-full object-contain px-3" />
                <div className="absolute inset-x-0 bottom-[4dvh] flex items-center justify-center gap-4 text-white">
                    <button type="button" aria-label="Foto sebelumnya" onClick={() => handleMove(-1)} className={tombol}>
                        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                    </button>
                    <button type="button" aria-label="Tutup" onClick={() => dialogRef.current.close()} className={tombol}>
                        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button>
                    <button type="button" aria-label="Foto berikutnya" onClick={() => handleMove(1)} className={tombol}>
                        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </dialog>
        </>
    );
}

// Galeri foto. Ketuk foto untuk melihat ukuran besar.
export default function PhotoGallery({ photos, photoClass = "" }) {
    const dialogRef = useRef(null);
    const [active, setActive] = useState(0);

    function handleOpen(index) {
        setActive(index);
        dialogRef.current.showModal();
    }

    return (
        <>
            <div className="grid grid-cols-2 gap-3">
                {photos.map((item, index) => (
                    <Reveal key={item.alt} from={index % 2 ? "kanan" : "kiri"} className={item.lebar ? "col-span-2" : ""}>
                        <button type="button" onClick={() => handleOpen(index)} aria-label={`Perbesar foto: ${item.alt}`} className={`group block w-full cursor-pointer overflow-hidden ${item.lebar ? "aspect-[3/2]" : "aspect-[3/4]"} ${photoClass}`}>
                            <img src={item.foto} alt={item.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: item.posisi }} />
                        </button>
                    </Reveal>
                ))}
            </div>

            <PhotoDialog dialogRef={dialogRef} photos={photos} active={active} setActive={setActive} />
        </>
    );
}
