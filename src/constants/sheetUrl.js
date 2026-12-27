// URL web app Google Apps Script untuk menyimpan ucapan dan konfirmasi kehadiran ke Google Sheets.
// Isi lewat .env (VITE_SHEET_URL). Kalau kosong, form berjalan dalam mode demo dan tidak tersimpan.
const sheetUrl = import.meta.env.VITE_SHEET_URL || "";

export default sheetUrl;
