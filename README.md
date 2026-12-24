# Risetpedia

Katalog pencari jurnal dan conference legit lintas keilmuan, live di
[risetpedia.vercel.app](https://risetpedia.vercel.app).

## Fitur

- Pilih kategori keilmuan dulu, lalu jelajahi venue di kategori itu saja
  (aplikasi ringan, tanpa dashboard berlebihan).
- Filter pulau dan luar negeri, urut deadline, tanggal acara, harga,
  jarak, gratis, atau nama.
- Scanner anti-predator: masukkan nama, singkatan, atau URL venue untuk
  skor risiko 0 sampai 100 beserta sinyal yang terdeteksi.
- Rencana tersimpan di browser pengguna.

## Kebijakan verifikasi

Kategori utama hanya berisi venue yang terbukti terindeks (Scopus,
Google Scholar, IEEE, ACM, SINTA, dan sejenisnya). Venue yang belum
terverifikasi tidak dihapus, tetapi ditempatkan di satu kategori
**Unverified** dengan peringatan untuk berhati-hati dan memverifikasi
sendiri sebelum submit atau membayar.

## Struktur

- `index.html` antarmuka PWA satu berkas.
- `katalog.json` katalog venue yang dimuat asinkron.
- `manifest.webmanifest` dan `sw.js` dukungan PWA/offline.
- `icons/` ikon aplikasi.

## Hak cipta

© Dea Saka Kurnia Putra. Dilarang menyalin, mendistribusikan,
memodifikasi, dan melakukan Reverse Engineering tanpa izin tertulis.
