# Changelog

## 2.0.1
Perbaikan kritis: semua build gagal total sebelum sempat berjalan.
- `build.yml` (job `sign`) memakai `${{ runner.temp }}` di dalam `env:` level job. Context `runner` tidak tersedia di situ, sehingga GitHub menolak workflow saat dipanggil (`422 Unrecognized named-value: 'runner'`) dan build selalu gagal 8% tanpa sempat mengompilasi apa pun. Diganti dengan step `Resolve runner-local paths` yang menulis `BUNDLETOOL_JAR` ke `$GITHUB_ENV` memakai variabel lingkungan bawaan runner `$RUNNER_TEMP`.
- `js/template.js` disinkronkan ulang dari `apk-template` agar repo build yang sudah ada otomatis menerima perbaikan ini lewat banner "Perbarui repo build".
- Teks hasil analisis ZIP yang menyebut "Gradle 8.7" diperbaiki menjadi versi yang sebenarnya dipakai runner (8.11.1).

## 2.0.0
Penulisan ulang tampilan di atas kode dashboard yang sama, dengan perbaikan akar masalah build.

Dashboard
- Tampilan neobrutalism putih: kertas krem, kartu putih, garis tinta tebal, bayangan offset keras, sudut sedikit melengkung. Lapisan "finishing" lama yang menimpa gaya ini dihapus.
- Seluruh ikon memakai SVG line-art (108 ikon, satu per fungsi). Emoji tidak dipakai.
- Video hero menggantikan banner hitam: berulang, dibisukan, tanpa teks; bisa diganti video sendiri lewat Pengaturan.
- Pengaturan (tombol tiga garis) ditata dalam 4 tab: Koneksi, Tampilan, Build, Data.
- Studio Tampilan: 12 gaya siap pakai, 15 tema kertas (5 gelap), 14 warna aksen + warna bebas, 6 warna tinta, tebal garis, sudut, ukuran/arah/warna bayangan, 9 font, ukuran teks, tebal ikon, kepadatan, lebar, header, navigasi, saklar, efek kartu, gaya tombol, 7 pola latar, animasi, video hero, urutan dan visibilitas widget, ekspor/impor.
- Koneksi repo build memakai username pemilik + nama repo + token. Repo boleh milik akun lain atau organisasi, publik atau private. Format `owner/repo` juga diterima.
- Pustaka template: 13 aplikasi siap pakai yang dibuat di HP (tanpa hosting) dan 14 preset pembungkus situs.
- 15 izin aplikasi, termasuk mikrofon, Bluetooth, perangkat terdekat, media, kontak, kalender, telepon.
- JSZip disertakan lokal (tidak lagi bergantung CDN).
- Build tidak lagi dihentikan bila kunci tanda tangan tetap gagal diaktifkan; build memakai kunci sementara dan memberi peringatan.

Mesin build (apk-template)
- Semua jenis proyek diterima. Jenis yang tidak dikenal dibungkus sebagai aplikasi universal; tanpa index.html pun APK tetap dibuat.
- ZIP berisi entri tidak aman (keluar folder, symlink) dilewati, bukan menggagalkan build.
- package.json rusak tidak lagi membatalkan build; kegagalan `npm run build` jatuh ke berkas sumber statis.
- Perbaikan penyebab build gagal pada ZIP tanpa lockfile: `setup-node` dengan `cache: npm` dihapus.
- Validasi versionCode dan ikon peluncur menjadi peringatan, bukan kegagalan.
- Mode kompatibilitas maksimal (HTTP, konten campuran, autoplay media, cookie pihak ketiga) aktif secara bawaan.
- Izin runtime untuk mikrofon, media, Bluetooth, perangkat terdekat, kontak, kalender, telepon.


## 1.2.0 — 14 November 2026

- Template repo, nama repo build, visibilitas, dan file workflow bebas dipilih pengguna; workflow sendiri tidak ditimpa.
- Repo public diperbolehkan (dengan konfirmasi saat mengunggah ZIP); tidak lagi diblokir.
- ZIP tanpa batas ukuran dari sisi aplikasi (unggah per bagian 25 MB, retry otomatis).
- Ikon: semua format gambar dan ukuran diterima, dioptimalkan otomatis; kegagalan ikon memakai ikon bawaan.
- Retry otomatis untuk SDK, unduhan bundletool, dan kompilasi.
- Tampilan baru: lembut, konsisten, kontras tinggi.

## 1.1.0 — 13 November 2026

- Build sekarang memiliki ID unik dan mengambil release tepat dari run yang memulainya; tidak lagi bergantung pada release terakhir yang mungkin berasal dari build lama.
- Antrean build menunggu workflow aktif selesai sebelum mengirim dispatch berikutnya.
- Package ID Java/Kotlin yang memakai keyword dinormalisasi agar Gradle tidak menghasilkan package yang tidak valid.
- `versionCode` selalu dinaikkan untuk build update; APK diperiksa dan build dihentikan jika versionCode hasil tidak sesuai.
- Keystore tetap dibuat sekali, dienkripsi, disimpan di repository build, dan dipakai ulang. Build tanpa signing key sementara tidak diterbitkan.
- Kompilasi sumber dan signing dipisah ke dua job/runner. `SRC_TOKEN` hanya tersedia saat clone; `KS_*` dan `GH_TOKEN` hanya tersedia pada job signing.
- Ikon PNG diterapkan ke adaptive icon, seluruh density mipmap, dan AndroidManifest pada proyek dasar maupun proyek Gradle/Flutter/Capacitor/React Native.
- APK/AAB ditandatangani ulang, diverifikasi, diberi SHA-256, dan metadata package/version/icon diperiksa. APK juga di-zipalign 16 KB; ELF native libraries dan BundleConfig AAB diaudit untuk page size 16 KB.
- Repo build baru dibuat private; unggahan ZIP ditolak jika repo build masih public.
- Ekstraksi ZIP menolak path traversal, symlink, ZIP terenkripsi, dan arsip dengan ukuran/entri berlebihan.
- WebView menonaktifkan akses file, mixed content, dan navigasi `file:`/`javascript:`; Safe Browsing aktif dan backup aplikasi dinonaktifkan.
- Generator dasar menggunakan compileSdk/targetSdk 36. Proyek sumber yang diimpor tetap perlu memeriksa konfigurasi SDK-nya sendiri.
- Ditambahkan kebijakan privasi, checklist publikasi, dan audit izin sensitif di hasil signing.
