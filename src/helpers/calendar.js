// Mengubah waktu ke format Google Calendar, contoh: 20270424T020000Z
function formatDate(date) {
    return new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

// Jam belum ada: disimpan sebagai acara seharian. Jam selesai belum ada: dibuat 3 jam
function getDates(acara) {
    if (acara.mulai.includes("T")) {
        const selesai = acara.selesai || new Date(new Date(acara.mulai).getTime() + 3 * 3600000);

        return `${formatDate(acara.mulai)}/${formatDate(selesai)}`;
    }

    const besok = new Date(acara.mulai);
    besok.setUTCDate(besok.getUTCDate() + 1);

    return `${formatDate(acara.mulai).slice(0, 8)}/${formatDate(besok).slice(0, 8)}`;
}

// Membuat link "Simpan ke Kalender"
export function getCalendarUrl(acara, pasangan) {
    const params = new URLSearchParams({
        action: "TEMPLATE",
        text: `${acara.nama} ${pasangan}`,
        dates: getDates(acara),
        location: `${acara.tempat}, ${acara.alamat}`
    });

    return `https://calendar.google.com/calendar/render?${params}`;
}
