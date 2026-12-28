# Undangan Pernikahan Digital

Undangan pernikahan digital berbasis web, dibuka lewat link dengan nama tamu (`?to=Nama`). Dibuat dengan React + Vite + Tailwind CSS.

Proyek ini versi demo dari pesanan undangan sungguhan. **Semua nama, alamat, dan nomor rekening hanya karangan.** Foto diambil dari [Unsplash](https://unsplash.com).

**Demo:** https://undangan-demo-rust.vercel.app

- Versi mempelai wanita (tema hijau): [/wanita?to=Budi Santoso](https://undangan-demo-rust.vercel.app/wanita?to=Budi%20Santoso)
- Versi mempelai pria (adat Minang): [/pria?to=Budi Santoso](https://undangan-demo-rust.vercel.app/pria?to=Budi%20Santoso)
- Ketik nama, buka amplop, dan 12 tema lain: [halaman depan](https://undangan-demo-rust.vercel.app)

## Tampilan

**Halaman depan: ketik nama, lalu buka amplopnya**

![Halaman depan](public/og/home.jpg)

**Versi mempelai wanita (Garden Green)**

![Versi mempelai wanita](docs/screenshot-wanita.webp)

**Versi mempelai pria (Adat Minang, marun dan emas)**

![Versi mempelai pria](docs/screenshot-pria.webp)

## Fitur

- **Nama tamu di link**: `?to=Budi Santoso` tampil di sampul dan otomatis mengisi form.
- **Dua undangan untuk satu pasangan**: versi pihak wanita dan versi pihak pria, dengan tanggal, lokasi, dan tema yang berbeda.
- **Ganti tema lewat link**: versi wanita bisa dibuka dengan `?tema=pink`, versi pria dengan `?tema=hijau`.
- **Ucapan dan RSVP tersimpan ke Google Sheets** lewat Google Apps Script, tanpa server sendiri. Pemilik acara cukup membuka spreadsheet untuk melihat ucapan dan daftar tamu yang hadir.
- **Amplop 3D di halaman depan**: nama yang diketik langsung tertulis di amplop, lalu amplopnya berbalik, segelnya terbuka, dan undangannya keluar.
- **Adegan pembuka yang digerakkan scroll**: di versi pria, senja berganti malam lalu kamera masuk lewat pintu rumah gadang. Di versi wanita, foto selebar layar masuk ke lengkungan dan bunga mekar di sekelilingnya.
- **Tampilan laptop sendiri**: panel pemandangan besar dengan menu ke tiap bagian. Bulan berjalan dan taman tumbuh mengikuti scroll.
- **Kartu tamu**: setelah konfirmasi hadir, tamu mendapat kartu bernama yang bisa disimpan sebagai gambar.
- **Galeri tumpukan foto**: lempar foto teratas ke samping, atau ketuk untuk memperbesar. Bisa juga dengan keyboard.
- **Musik latar** dengan tombol putar/jeda.
- **Hitung mundur** ke hari acara, tombol simpan ke Google Calendar, dan link Google Maps.
- **Love Gift**: amplop yang bisa dibuka, nomor rekening dengan tombol salin.
- **Preview link WhatsApp**: setiap versi punya judul, deskripsi, dan gambar sendiri.
- **Responsif** untuk HP dan desktop, serta menghormati pengaturan _reduce motion_.
- **12 contoh tema lain** di rak yang bisa digeser: chat grup, desktop Y2K, game pixel, photobooth, gaya Instagram, minimalis, malam berbintang, pantai, dongeng pop-up, floral, adat, dan Jawa klasik.

## Keamanan form

- Kolom jebakan (_honeypot_) untuk menyaring bot.
- Panjang nama dan ucapan dibatasi.
- Teks yang diawali `=`, `+`, `-`, atau `@` disimpan sebagai teks biasa, supaya tidak dijalankan sebagai rumus spreadsheet.
- Satu nama hanya punya satu jawaban RSVP. Kalau mengisi lagi, jawaban lama diperbarui.
- Ucapan ditampilkan sebagai teks biasa (tanpa `dangerouslySetInnerHTML`).

## Tech stack

- React 19, Vite, React Router
- Tailwind CSS v4
- Motion (animasi)
- Google Apps Script + Google Sheets (penyimpanan ucapan dan RSVP)
- Oxlint

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` untuk halaman depan, atau langsung `http://localhost:5173/wanita?to=Nama Tamu`.

Tanpa `.env`, form ucapan dan RSVP berjalan dalam **mode demo**: tampil normal, tetapi tidak tersimpan ke mana pun.

## Menyambungkan ke Google Sheets (opsional)

1. Buat spreadsheet baru di Google Sheets, lalu buka **Ekstensi → Apps Script**.
2. Tempel isi [apps-script/Code.gs](apps-script/Code.gs), lalu simpan.
3. Klik **Terapkan → Deployment baru → Aplikasi web**. Pilih _Jalankan sebagai: Saya_ dan _Yang memiliki akses: Siapa saja_.
4. Salin URL yang berakhiran `/exec`.
5. Salin `.env.example` menjadi `.env`, lalu isi:

```
VITE_SHEET_URL=https://script.google.com/macros/s/xxxx/exec
```

Sheet **Ucapan Wanita**, **Kehadiran Wanita**, **Ucapan Pria**, dan **Kehadiran Pria** dibuat otomatis saat data pertama masuk.

## Mengganti isi undangan

Semua data pasangan ada di satu file: [src/constants/pesanan.js](src/constants/pesanan.js). Isinya nama, orang tua, foto, jadwal acara, alamat, rekening, dan hashtag.

## Struktur folder

```
src/
├── views/        halaman: VersiWanita, VersiPria, Home, dan tema lain
├── components/   komponen yang dipakai ulang: HeroEnvelope, DesktopPanel, GuestPass, WishForm, RsvpForm, ...
├── constants/    data undangan dan URL Google Sheets
├── helpers/      fetch ke Google Sheets, link Google Calendar
└── assets/       foto, ornamen, dan musik
apps-script/      kode Google Apps Script untuk spreadsheet
```

## Kredit

- Foto: [Unsplash](https://unsplash.com) (Unsplash License)
- Font: Google Fonts melalui Fontsource
