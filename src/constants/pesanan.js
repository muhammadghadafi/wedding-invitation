import berdua1 from "../assets/pasangan/berdua-1.webp";
import berdua2 from "../assets/pasangan/berdua-2.webp";
import berdua3 from "../assets/pasangan/berdua-3.webp";
import berdua4 from "../assets/pasangan/berdua-4.webp";
import berdua5 from "../assets/pasangan/berdua-5.webp";
import berdua6 from "../assets/pasangan/berdua-6.webp";
import fotoWanita from "../assets/pasangan/wanita.webp";
import fotoPria from "../assets/pasangan/pria.webp";

// Data demo: satu pasangan, dua undangan (beda tuan rumah).
// Semua nama, alamat, dan nomor rekening di bawah hanya karangan. Foto dari Unsplash.
export const shared = {
    wanita: {
        panggilan: "Salsa",
        nama: "Salsa Amelia, S.Pd.",
        orangTua: "Putri pertama dari Bapak Ahmad Fauzi & Ibu Rina Marlina",
        foto: fotoWanita,
        posisi: "50% 50%"
    },
    pria: {
        panggilan: "Fajar",
        nama: "Fajar Ramadhan, S.T.",
        orangTua: "Putra kedua dari Bapak Hasan Basri & Ibu Yulia Sari",
        foto: fotoPria,
        posisi: "50% 50%"
    },
    // Foto berdua untuk adegan pembuka versi A
    pembuka: [
        { foto: berdua4, alt: "Pasangan pengantin berjalan bergandengan", posisi: "50% 55%" },
        { foto: berdua3, alt: "Pasangan pengantin berpelukan di tepi pantai", posisi: "50% 30%" }
    ],
    // Galeri 6 foto: pas 3 baris, 2 foto per baris
    galeri: [
        { foto: berdua1, alt: "Pengantin bergandengan tangan", posisi: "50% 50%" },
        { foto: berdua2, alt: "Cincin pernikahan di jari pengantin", posisi: "50% 50%" },
        { foto: berdua3, alt: "Pengantin berpelukan di tepi pantai", posisi: "50% 30%" },
        { foto: berdua4, alt: "Pengantin berjalan di bawah pohon palem", posisi: "50% 55%" },
        { foto: berdua5, alt: "Buket bunga pengantin", posisi: "50% 50%" },
        { foto: berdua6, alt: "Kursi pengantin berhias bunga", posisi: "50% 50%" }
    ],
    // Hashtag pernikahan
    hashtag: "#SalsaFajarSelamanya",
    // Sama untuk kedua versi
    alamatKado: "Jl. Contoh Raya No. 10, Kel. Sukamaju, Kec. Bahagia, Kota Padang, Sumatera Barat",
    salam: "Assalamualaikum Warahmatullahi Wabarakatuh",
    penutup: "Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu.",
    salamPenutup: "Wassalamualaikum Warahmatullahi Wabarakatuh",
    // Bagian kisah tampil kalau sudah diisi, contoh: { tahun: "2024", judul: "Lamaran", isi: "..." }
    cerita: [],
    ucapan: []
};

// Versi A: undangan dari pihak mempelai wanita
export const versiA = {
    pembuka: "Dengan memohon ridho serta rahmat Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri Akad Nikah serta Resepsi pernikahan kami.",
    kutipan: "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang.",
    sumber: "QS. Ar-Rum: 21",
    rekening: [
        { bank: "Bank Contoh", nomor: "1234567890", atasNama: "Salsa Amelia" },
        { bank: "Dompet Digital Contoh", nomor: "081200000000", atasNama: "Salsa Amelia" }
    ],
    acara: [
        {
            nama: "Akad Nikah",
            hari: "Sabtu",
            tanggal: "23",
            bulan: "Januari 2027",
            jam: "08.00 WIB sampai selesai",
            mulai: "2027-01-23T08:00:00+07:00",
            tempat: "Kediaman Mempelai Wanita",
            alamat: "Jl. Melati No. 12, Kota Padang",
            maps: "https://www.google.com/maps/search/?api=1&query=Padang"
        },
        {
            nama: "Resepsi",
            hari: "Sabtu",
            tanggal: "23",
            bulan: "Januari 2027",
            jam: "08.00 WIB sampai selesai",
            mulai: "2027-01-23T08:00:00+07:00",
            tempat: "Kediaman Mempelai Wanita",
            alamat: "Jl. Melati No. 12, Kota Padang",
            maps: "https://www.google.com/maps/search/?api=1&query=Padang"
        }
    ]
};

// Versi B: undangan dari pihak mempelai pria (adat Minang)
export const versiB = {
    salam: "Assalamualaikum Wr. Wb.",
    pembuka: "Dengan memohon ridho serta rahmat Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri baralek pernikahan kami.",
    arab: "وَقَالَ عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ: {مَنْ تَزَوَّجَ فَقَدْ أُعْطِيَ نِصْفَ الْعِبَادَةِ}",
    kutipan: "Dari Anas bin Malik RA, Rasulullah SAW bersabda: \"Siapa yang menikah maka sungguh ia telah diberi setengahnya ibadah.\"",
    sumber: "HR Abu Ya'la",
    rekening: [
        { bank: "Bank Contoh", nomor: "0987654321", atasNama: "Fajar Ramadhan" },
        { bank: "Dompet Digital Contoh", nomor: "081300000000", atasNama: "Fajar Ramadhan" }
    ],
    acara: [
        {
            nama: "Baralek",
            hari: "Sabtu",
            tanggal: "30",
            bulan: "Januari 2027",
            jam: "09.00 WIB sampai selesai",
            mulai: "2027-01-30T09:00:00+07:00",
            tempat: "Kediaman Mempelai Pria",
            alamat: "Jl. Kenanga No. 8, Kota Bukittinggi",
            maps: "https://www.google.com/maps/search/?api=1&query=Bukittinggi"
        }
    ]
};
