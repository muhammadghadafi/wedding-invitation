import sheetUrl from "../constants/sheetUrl";

// Mengambil daftar ucapan dari Google Sheets (undangan: "wanita" atau "pria")
export async function fetchUcapan(undangan) {
    const response = await fetch(`${sheetUrl}?undangan=${encodeURIComponent(undangan)}`);

    if (!response.ok) {
        throw new Error("Gagal memuat ucapan.");
    }

    const data = await response.json();

    return data.ucapan || [];
}

// Mengirim ucapan atau konfirmasi kehadiran ke Google Sheets
export async function kirimData(data) {
    // Pakai text/plain supaya browser tidak mengirim preflight, karena Apps Script tidak mendukungnya
    const response = await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
    });
    const hasil = await response.json();

    if (!hasil.ok) {
        throw new Error("Gagal mengirim.");
    }
}
