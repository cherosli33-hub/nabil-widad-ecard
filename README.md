# Widad & Nabil · Strawberry Matcha Garden

Kad jemputan pertunangan dalam Bahasa Melayu. Laman statik dengan sampul animasi, lapisan bunga dan rama-rama, kiraan detik waktu Malaysia, muzik piano dan pautan ke Google Maps.

## Pratonton

Jalankan `node build.mjs`, kemudian `python -m http.server 8063 --directory dist`. Buka http://localhost:8063. Tiada pakej Node diperlukan.

## Cloudflare Pages

Gunakan cabang `main`, arahan binaan `node build.mjs` dan direktori output `dist`. Tetapkan pemboleh ubah binaan `SITE_URL` kepada alamat HTTPS produksi yang rasmi, termasuk domain tersuai jika digunakan. Binaan menjana canonical dan URL imej Open Graph terus dalam HTML. Untuk Direct Upload, tetapkan `SITE_URL` sebelum menjalankan arahan binaan dan muat naik folder `dist`.

## Kandungan dan aset

- `site/index.html` mengandungi teks jemputan dan metadata perkongsian.
- `site/config.js` menyimpan masa Malaysia, lokasi dan fail audio.
- `site/assets/` mengandungi hiasan daripada kad yang dibekalkan, grafik perkongsian dan fon berlesen SIL OFL.
- Rakaman piano dibekalkan oleh pemilik projek yang mengesahkan izin penerbitan awam. Tetapkan `music` kepada `false` dalam `site/playback.json` untuk menyahaktifkan muzik.
- Video rujukan gerakan tidak tersedia semasa pembangunan.
