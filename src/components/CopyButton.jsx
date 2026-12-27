import { useState } from "react";

// Menyalin nomor rekening atau alamat
export default function CopyButton({ text, className, label = "Salin nomor" }) {
    const [status, setStatus] = useState("");

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(text);
            setStatus("Tersalin");
        } catch {
            setStatus("Gagal, salin manual");
        }

        setTimeout(() => setStatus(""), 2000);
    }

    return (
        <>
            <button type="button" onClick={handleCopy} className={className} aria-live="polite">
                {status || label}
            </button>
        </>
    );
}
