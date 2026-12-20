# Changelog

## 2.0.4
Perbaikan untuk proyek Android yang DIUNGGAH pengguna sendiri (jenis "gradle"/"capacitor"/"rn"/"flutter") yang gagal persis di tahap mengompilasi (`assembleRelease`), bukan di tahap infrastruktur NexaBuild.
- Penyebab yang ditambal: step "Install Android SDK 36" hanya memasang `platforms;android-36` + `build-tools;36.0.0`. Proyek yang diunggah bisa saja menyatakan `compileSdk`/`buildToolsVersion` versi lain di `build.gradle`-nya sendiri (NexaBuild tidak pernah mengubah nilai itu, lihat `patch.py`); bila platform/`build-tools` yang dibutuhkan proyek itu tidak terpasang di runner, Gradle gagal di tengah kompilasi dengan pesan generik ("BUILD FAILED", exit code 1) tanpa diagnosis yang jelas di ringkasan.
- Perbaikan: step yang sama sekarang juga memasang cakupan tambahan `platforms;android-33/34/35` dan `build-tools;33.0.2/34.0.0/35.0.0` secara best-effort (kegagalan memasang salah satu paket tambahan ini tidak menggagalkan build; hanya paket wajib `android-36`/`36.0.0` yang bisa menghentikan build bila gagal), supaya proyek lawas dengan compileSdk berapa pun yang umum dipakai tetap menemukan SDK yang ia butuhkan.
- Nama step sengaja dipertahankan "Install Android SDK 36" (bukan diubah sesuai isinya yang sekarang lebih luas) karena dashboard (`console.js`, `home.js`) mencocokkan step berdasarkan nama persis/awalan untuk indikator real-time; mengubah nama step akan merusak indikator "SDK dan build-tools siap" di layar Build.
- Ditemukan sekaligus ditambal: indikator real-time di halaman Beranda (`home.js`, `PL["Setup Gradle"]`) memakai pencocokan nama step persis, sehingga sejak step "Setup Gradle" dipecah jadi dua (per jenis proyek, lihat 2.0.3) ikon "Gradle" di ringkasan Beranda tidak pernah lagi menyala meski step-nya sukses. Diperbaiki agar ikut mencocokkan awalan nama step, sama seperti yang sudah dipakai di layar Build.
- `js/template.js` disinkronkan ulang.

## 2.0.3
Audit menyeluruh lanjutan (tanpa laporan kegagalan baru) untuk memastikan seluruh komponen build sudah versi stabil terbaru dan tidak ada celah tersisa yang bisa memicu error di masa depan.
- Template Android bawaan NexaBuild (dipakai untuk jenis proyek "generated"/"web") masih memakai Android Gradle Plugin (AGP) 8.9.1 dan plugin Kotlin terpisah `org.jetbrains.kotlin.android` 2.2.20 — sudah tertinggal dari rilis stabil terbaru. Dinaikkan ke **AGP 9.5.0** (rilis stabil resmi terbaru). Karena AGP 9.0 ke atas sudah menyertakan "built-in Kotlin" yang justru **bentrok (build error)** bila plugin Kotlin terpisah masih dipasang, plugin `org.jetbrains.kotlin.android` dan blok `kotlinOptions { jvmTarget = "17" }` dihapus dari template (jvmTarget otomatis mengikuti `compileOptions` yang sudah diatur Java 17) — ini mencegah kegagalan build baru yang pasti akan muncul jika AGP hanya dinaikkan begitu saja tanpa migrasi ini.
- Step "Setup Gradle" di `build.yml` dibuat mengikuti jenis proyek: proyek bawaan NexaBuild sendiri ("generated"/"web", yang sepenuhnya dikendalikan template ini) memakai **Gradle 9.6.0** (versi minimum/bawaan resmi untuk AGP 9.5.0), sedangkan proyek Android yang diunggah pengguna sendiri (jenis "gradle" tanpa `gradlew`, "capacitor", "rn", "flutter") tetap memakai Gradle 8.11.1 agar kompatibilitas mundur dengan proyek lama milik pengguna tidak ikut berisiko rusak oleh lompatan versi besar yang tidak mereka kontrol.
- Diverifikasi: AGP 9.6.0 masih berstatus preview/alpha (belum stabil) sehingga sengaja tidak dipakai; `compileSdk`/`targetSdk`, `build-tools;36.0.0`, dan ambang peringatan target API Google Play (≥36) pada `collect.py` sudah diperiksa ulang dan masih sesuai dengan ketentuan Google Play saat ini, tidak perlu diubah.
- Kode `MainActivity.kt` yang dihasilkan diperiksa ulang: tidak memakai sintaks Kotlin apa pun yang bergantung versi lama, sepenuhnya kompatibel dengan compiler Kotlin bawaan AGP 9.5.0.
- `js/template.js` disinkronkan ulang agar repo build pengguna menerima seluruh pembaruan ini lewat banner "Perbarui repo build".

## 2.0.2
Perbaikan lanjutan: build sudah lolos tahap validasi workflow, tapi gagal di step "Install image processor".
- Penyebab: step ini memanggil Python bawaan sistem di runner `ubuntu-latest`, yang versinya bisa berubah sewaktu-waktu mengikuti image GitHub. Saat versi sistemnya naik, tidak ada wheel siap pakai untuk `Pillow==11.1.0` yang dipasang sebelumnya, sehingga pip terpaksa mengompilasi dari sumber dan gagal (`Failed building wheel for Pillow`).
- Perbaikan: menambahkan step `Setup Python` (`actions/setup-python@v5`, Python 3.12 tetap/terkunci, tidak ikut bergeser mengikuti image runner), melonggarkan versi ke rentang modern `Pillow>=11.1,<15` dengan `--prefer-binary` (otomatis memakai rilis terbaru yang tersedia, saat ini 13.x), dan menambahkan fallback pemasangan dependency kompilasi (`zlib1g-dev`, `libjpeg-dev`, dll.) jika suatu saat tetap tidak ada wheel siap pakai.
- Sekalian membersihkan semua peringatan "deprecated"/Node 20 yang muncul di log: `actions/checkout` dinaikkan ke v5, `actions/setup-java` ke v5, `actions/setup-node` ke v5 (sudah dicek resmi tersedia), di seluruh workflow (`build.yml`, `check.yml`, `ci.yml`, `pages.yml`).
- `js/template.js` disinkronkan ulang lagi supaya repo build pengguna menerima semua perbaikan ini.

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
