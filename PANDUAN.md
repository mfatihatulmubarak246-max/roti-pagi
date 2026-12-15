# Panduan Menyelesaikan Soal 3

## A. Ganti data contoh
Nomor WhatsApp (cari `6280000000000` dan `0800-0000-0000` di index.html), alamat, peta, jam buka,
email, dan tautan Instagram/Facebook masih contoh. Harga Roti Keju, Roti Tawar Susu, Roti Kasur Susu,
dan isi/harga hampers juga karangan contoh.
Cek juga semua foto. Untuk foto sendiri, buat folder `img/`, lalu ganti alamat foto di index.html.

## B. Google Sheets + Apps Script
1. Buat Google Sheets baru bernama "Pesanan Roti Pagi".
2. Menu Ekstensi > Apps Script. Hapus isinya, tempel isi `google-apps-script/Code.gs`, Simpan.
3. Deploy > New deployment > jenis Web app. Execute as: Me. Who has access: Anyone.
4. Klik Deploy, izinkan akses, salin URL yang berakhiran `/exec`.
5. Tempel URL itu di `js/config.js`: `const SCRIPT_URL = "https://script.google.com/macros/s/.../exec";`

## C. GitHub Pages
1. Buat repositori publik baru, misalnya `roti-pagi`.
2. "Add file > Upload files", seret SEMUA isi folder (index.html harus berada di akar repositori), Commit.
3. Settings > Pages > Source: Deploy from a branch > Branch: main, folder / (root) > Save.
4. Tunggu 1-3 menit. Alamatnya: https://USERNAME.github.io/roti-pagi/

## D. Isi data uji lewat website online
| Kue Custom | Jenis Kue | | Pemesanan Online | Produk |
|---|---|---|---|---|
| Data 1 | Kue Ulang Tahun | | Data 1 | Roti Sobek Cokelat |
| Data 2 | Kue Pernikahan | | Data 2 | Croissant Butter |
| Data 3 | Snack Box | | Data 3 | Donat Gula |

Screenshot kedua tab di Google Sheets, lalu catat tautan website dan repositori.
Gunakan nomor WhatsApp dan nama contoh, karena akan ikut terkumpul di laporan.
