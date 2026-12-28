import { useState } from "react";
import { useSearchParams } from "react-router";
import { kirimData } from "../helpers/sheet";
import GuestPass from "./GuestPass";

// Form konfirmasi kehadiran. Kalau prop simpanKe diisi ("wanita"/"pria"), jawaban disimpan ke Google Sheets.
// Tanpa simpanKe masih contoh: belum tersimpan ke mana pun.
// kartu: data kartu tamu yang muncul setelah tamu memilih hadir (boleh kosong).
export default function RsvpForm({ inputClass, buttonClass, pilihanClass, simpanKe = "", kartu }) {
    const [searchParams] = useSearchParams();
    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        nama: searchParams.get("to")?.trim().slice(0, 60) || "",
        kehadiran: "Hadir",
        jumlah: 1
    });

    // Mengubah nilai form berdasarkan input
    function handleForm(value, fieldName) {
        setForm((oldValue) => {
            return {
                ...oldValue,
                [fieldName]: value
            };
        });
    }

    // Mengirim konfirmasi kehadiran
    async function handleSubmit(e) {
        e.preventDefault();

        const nama = form.nama.trim();

        if (!nama || sending) {
            return;
        }

        if (simpanKe) {
            try {
                setSending(true);
                setError("");

                await kirimData({ undangan: simpanKe, jenis: "kehadiran", nama, kehadiran: form.kehadiran, jumlah: form.jumlah });
            } catch {
                setError("Konfirmasi gagal terkirim. Periksa koneksi lalu coba lagi.");
                return;
            } finally {
                setSending(false);
            }
        }

        setSent(true);
    }

    if (sent) {
        return (
            <>
                <div className="py-6 text-center" role="status">
                    <p className="text-xl font-bold">Terima kasih, {form.nama}!</p>
                    <p className="mt-2">{form.kehadiran === "Hadir" ? `Sampai jumpa di hari bahagia kami. Kami siapkan tempat untuk ${form.jumlah} orang.` : "Doa baik dari Anda sudah sangat berarti bagi kami."}</p>
                    {kartu && form.kehadiran === "Hadir" && <GuestPass nama={form.nama.trim()} jumlah={form.jumlah} buttonClass={buttonClass} {...kartu} />}
                    <button type="button" onClick={() => setSent(false)} className="mx-auto mt-3 block cursor-pointer py-2 underline underline-offset-4">Ubah jawaban</button>
                </div>
            </>
        );
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="grid gap-5 text-left">
                <label className="grid gap-1.5">
                    Nama
                    <input
                        required
                        maxLength={60}
                        className={inputClass}
                        value={form.nama}
                        onChange={(e) => handleForm(e.target.value, "nama")}
                    />
                </label>
                <fieldset>
                    <legend className="mb-1.5">Apakah Anda akan hadir?</legend>
                    <div className="grid grid-cols-2 gap-3">
                        {["Hadir", "Tidak hadir"].map((pilihan) => (
                            <label key={pilihan} className={`cursor-pointer py-3 text-center has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${pilihanClass}`}>
                                <input
                                    type="radio"
                                    name="kehadiran"
                                    className="sr-only"
                                    checked={form.kehadiran === pilihan}
                                    onChange={() => handleForm(pilihan, "kehadiran")}
                                />
                                {pilihan}
                            </label>
                        ))}
                    </div>
                </fieldset>
                {form.kehadiran === "Hadir" && (
                    <div className="flex items-center justify-between gap-3">
                        <span>Jumlah tamu</span>
                        <div className="flex items-center gap-2">
                            <button type="button" aria-label="Kurangi tamu" disabled={form.jumlah <= 1} onClick={() => handleForm(form.jumlah - 1, "jumlah")} className={`size-12 cursor-pointer text-xl disabled:opacity-40 ${pilihanClass}`}>−</button>
                            <span className="w-10 text-center text-2xl font-bold" aria-live="polite">{form.jumlah}</span>
                            <button type="button" aria-label="Tambah tamu" disabled={form.jumlah >= 5} onClick={() => handleForm(form.jumlah + 1, "jumlah")} className={`size-12 cursor-pointer text-xl disabled:opacity-40 ${pilihanClass}`}>+</button>
                        </div>
                    </div>
                )}
                {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
                <button type="submit" disabled={sending} className={`${buttonClass} disabled:cursor-wait disabled:opacity-60`}>
                    {sending ? "Mengirim..." : "Kirim konfirmasi"}
                </button>
            </form>
        </>
    );
}
