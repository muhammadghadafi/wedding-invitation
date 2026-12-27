// Sheet tujuan untuk tiap undangan dan jenis data
const SHEET = {
    wanita: { ucapan: "Ucapan Wanita", kehadiran: "Kehadiran Wanita" },
    pria: { ucapan: "Ucapan Pria", kehadiran: "Kehadiran Pria" }
};
const KOLOM = {
    ucapan: ["Waktu", "Nama", "Ucapan"],
    kehadiran: ["Waktu", "Nama", "Kehadiran", "Jumlah"]
};

// Mengambil sheet, dibuat otomatis kalau belum ada
function ambilSheet(undangan, jenis) {
    const nama = SHEET[undangan] && SHEET[undangan][jenis];
    if (!nama) return null;

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(nama);
    if (!sheet) {
        sheet = ss.insertSheet(nama);
        sheet.appendRow(KOLOM[jenis]);
        sheet.setFrozenRows(1);
    }
    return sheet;
}

// Membersihkan teks: dipotong sesuai batas dan dicegah jadi rumus spreadsheet
function bersihkan(teks, maks) {
    let hasil = String(teks || "").trim().slice(0, maks);
    if (/^[=+\-@]/.test(hasil)) hasil = "'" + hasil;
    return hasil;
}

function waktu() {
    return Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm");
}

function balas(data) {
    return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// GET: 100 ucapan terbaru untuk ditampilkan di undangan
function doGet(e) {
    const sheet = ambilSheet(e.parameter.undangan, "ucapan");
    if (!sheet || sheet.getLastRow() < 2) return balas({ ucapan: [] });

    const jumlah = Math.min(sheet.getLastRow() - 1, 100);
    const data = sheet.getRange(sheet.getLastRow() - jumlah + 1, 1, jumlah, 3).getDisplayValues();
    const ucapan = data.reverse().map((baris) => ({ waktu: baris[0], nama: baris[1], pesan: baris[2] }));
    return balas({ ucapan });
}

// POST: menyimpan ucapan atau konfirmasi kehadiran
function doPost(e) {
    let data;
    try {
        data = JSON.parse(e.postData.contents);
    } catch (error) {
        return balas({ ok: false });
    }

    // Kolom jebakan bot: manusia tidak pernah mengisinya
    if (data.website) return balas({ ok: true });

    const sheet = ambilSheet(data.undangan, data.jenis);
    const nama = bersihkan(data.nama, 60);
    if (!sheet || !nama) return balas({ ok: false });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
        if (data.jenis === "ucapan") {
            const pesan = bersihkan(data.pesan, 500);
            if (!pesan) return balas({ ok: false });
            sheet.appendRow([waktu(), nama, pesan]);
        } else {
            const kehadiran = data.kehadiran === "Hadir" ? "Hadir" : "Tidak hadir";
            const jumlah = kehadiran === "Hadir" ? Math.min(5, Math.max(1, parseInt(data.jumlah, 10) || 1)) : 0;
            const baris = [waktu(), nama, kehadiran, jumlah];

            // Nama yang sama mengubah jawabannya sendiri, tidak menambah baris baru
            const daftarNama = sheet.getLastRow() > 1 ? sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues() : [];
            const index = daftarNama.findIndex((isi) => String(isi[0]).toLowerCase() === nama.toLowerCase());
            if (index >= 0) {
                sheet.getRange(index + 2, 1, 1, 4).setValues([baris]);
            } else {
                sheet.appendRow(baris);
            }
        }
    } finally {
        lock.releaseLock();
    }
    return balas({ ok: true });
}
