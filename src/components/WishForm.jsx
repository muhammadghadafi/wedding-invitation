import { useEffect, useState } from "react";
import undangan from "../constants/undangan";
import { fetchUcapan, kirimData } from "../helpers/sheet";

// Form ucapan. Kalau prop simpanKe diisi ("wanita"/"pria"), ucapan disimpan ke Google Sheets
// dan terlihat oleh semua tamu. Tanpa simpanKe masih contoh: ucapan hilang saat di-refresh.
export default function WishForm({ inputClass, buttonClass, itemClass, ucapan = undangan.ucapan, namaAwal = "", tanyaKehadiran = true, simpanKe = "" }) {
    const [wishes, setWishes] = useState(ucapan);
    const [loading, setLoading] = useState(Boolean(simpanKe));
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        nama: namaAwal,
        kehadiran: tanyaKehadiran ? "Hadir" : "",
        pesan: "",
        website: ""
    });

    // Mengambil ucapan yang sudah tersimpan
    useEffect(() => {
        if (!simpanKe) {
            return;
        }

        let aktif = true;

        fetchUcapan(simpanKe)
            .then((data) => aktif && setWishes(data))
            .catch(() => aktif && setError("Ucapan belum bisa dimuat. Coba muat ulang halaman."))
            .finally(() => aktif && setLoading(false));

        return () => {
            aktif = false;
        };
    }, [simpanKe]);

    // Mengubah nilai form berdasarkan input
    function handleForm(value, fieldName) {
        setForm((oldValue) => {
            return {
                ...oldValue,
                [fieldName]: value
            };
        });
    }

    // Mengirim ucapan lalu menampilkannya paling atas
    async function handleSubmit(e) {
        e.preventDefault();

        const nama = form.nama.trim();
        const pesan = form.pesan.trim();

        if (!nama || !pesan || sending) {
            return;
        }

        if (simpanKe) {
            try {
                setSending(true);
                setError("");

                await kirimData({ undangan: simpanKe, jenis: "ucapan", nama, pesan, website: form.website });
            } catch {
                setError("Ucapan gagal terkirim. Periksa koneksi lalu coba lagi.");
                return;
            } finally {
                setSending(false);
            }
        }

        setWishes((previousWishes) => [{ ...form, nama, pesan, waktu: simpanKe ? "Baru saja" : "" }, ...previousWishes]);
        setForm({ ...form, pesan: "" });
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="grid gap-4 text-left">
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
                {tanyaKehadiran && (
                    <label className="grid gap-1.5">
                        Kehadiran
                        <select
                            className={inputClass}
                            value={form.kehadiran}
                            onChange={(e) => handleForm(e.target.value, "kehadiran")}
                        >
                            <option>Hadir</option>
                            <option>Tidak Hadir</option>
                        </select>
                    </label>
                )}
                <label className="grid gap-1.5">
                    Ucapan dan doa
                    <textarea
                        required
                        rows={3}
                        maxLength={500}
                        className={inputClass}
                        value={form.pesan}
                        onChange={(e) => handleForm(e.target.value, "pesan")}
                    />
                </label>
                {/* Jebakan bot: disembunyikan dari tamu, bot spam biasanya ikut mengisi */}
                <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    value={form.website}
                    onChange={(e) => handleForm(e.target.value, "website")}
                />
                {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
                <button type="submit" disabled={sending} className={`${buttonClass} disabled:cursor-wait disabled:opacity-60`}>
                    {sending ? "Mengirim..." : "Kirim ucapan"}
                </button>
            </form>

            <ul className="mt-8 grid max-h-96 gap-3 overflow-y-auto text-left" aria-live="polite" aria-busy={loading}>
                {loading && <li className="py-4 text-center opacity-75">Memuat ucapan...</li>}
                {!loading && !error && simpanKe && wishes.length === 0 && (
                    <li className="py-4 text-center opacity-75">Belum ada ucapan. Jadilah yang pertama mendoakan kami.</li>
                )}
                {wishes.map((wish, index) => (
                    <li key={wishes.length - index} className={itemClass}>
                        <div className="flex items-baseline justify-between gap-3">
                            <span className="min-w-0 font-bold break-words">{wish.nama}</span>
                            <span className="shrink-0 text-sm opacity-75">{wish.kehadiran || wish.waktu}</span>
                        </div>
                        <p className="mt-1 break-words whitespace-pre-line">{wish.pesan}</p>
                    </li>
                ))}
            </ul>
        </>
    );
}
