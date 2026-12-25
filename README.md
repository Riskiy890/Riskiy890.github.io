# Portofolio M Rizki, S.Kom

Website portofolio statis bergaya editorial hangat (tanpa dependensi build) yang disusun berdasarkan CV M Rizki, S.Kom.

## Struktur File
- `index.html` — Struktur halaman utama, navigasi, proyek, riwayat, keahlian, sertifikasi, dan kontak.
- `styles.css` — Sistem desain (mode terang/gelap, tipografi Newsreader + Plus Jakarta Sans + IBM Plex Mono, tata letak responsif, dan dukungan cetak).
- `script.js` — Filter proyek/riwayat/sertifikasi, modal studi kasus dengan simulasi kategori skor DASS-21, salin email/nomor telepon, dan form pesan langsung ke WhatsApp/email.

## Cara Membuka
Cukup klik dua kali file `index.html` untuk langsung melihatnya di browser. Tidak perlu instalasi `npm` atau server lokal.

## Cara Kustomisasi Cepat
1. **Pasang Foto Pribadi**: Buat folder `assets/` di dalam folder ini lalu simpan foto Anda sebagai `assets/foto.jpg`. Foto akan otomatis tampil di kartu profil (monokrom halus dan berwarna saat diarahkan kursor).
2. **Perbarui Deskripsi PT Biro Dinamika Psikologis**: Di CV sebelumnya, poin pekerjaan *Social Media Manager – PT Biro Dinamika Psikologis* terduplikasi dari *Pengelola Website Top Up Game*. Edit bagian tersebut di `index.html` dengan pencapaian asli Anda.
3. **Tambahkan Link Live Demo / GitHub**: Jika proyek *UMKMAssist* atau *Website Skrining Kesehatan Mental* sudah online, Anda bisa menambahkan tautannya ke objek `PROJECTS` di `script.js`.

## Publikasi Online
Folder ini siap diunggah langsung ke **GitHub Pages**, **Netlify Drop**, **Cloudflare Pages**, atau **Vercel** tanpa proses build.
