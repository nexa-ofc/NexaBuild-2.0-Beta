# NexaBuild — checklist sebelum publikasi

## Deployment PWA
- [ ] Host melalui HTTPS (GitHub Pages atau static hosting).
- [ ] Pastikan `manifest.json`, `sw.js`, `icons/`, `css/`, dan seluruh `js/` berada pada path yang sama.
- [ ] Setelah deploy, buka ulang PWA dan pastikan service worker memakai cache `v18`.
- [ ] Pastikan tautan `privacy.html` dapat dibuka dan sesuai dengan deployment yang diterbitkan.
- [ ] Uji instalasi PWA di Android dan desktop.
- [ ] Uji koneksi GitHub dengan token uji yang memiliki izin repo/workflow. Jangan menaruh token di source code, URL, issue, atau screenshot.

## Repo build dan data
- [ ] Tentukan visibilitas repo build berdasarkan sensitivitas sumber. ZIP yang di-commit ke repo publik dapat dibaca publik dan tetap ada di riwayat Git.
- [ ] Untuk sumber privat, gunakan URL repo privat dan secret `SRC_TOKEN`; jangan commit ZIP privat ke repo publik.
- [ ] Jika mengaktifkan unggah ZIP langsung ke repo publik, pastikan seluruh isi ZIP memang boleh dipublikasikan.
- [ ] Pastikan `KS_SEED` aktif atau keystore lama telah diimpor. Jangan menghapus `.nexa/release.jks.enc` atau mengganti `KS_SEED` setelah aplikasi dirilis.
- [ ] Pastikan repo template ditandai sebagai GitHub Template Repository.
- [ ] Jangan menyimpan token atau password dalam `README`, konfigurasi, log, atau commit.

## Uji build
- [ ] Pertahankan `SRC_TOKEN` hanya pada langkah Prepare source; `KS_*` dan `GH_TOKEN` hanya pada job signing tepercaya. Jangan berikan secret tersebut ke langkah Build.
- [ ] Build proyek scratch dan pastikan ikon launcher kustom tampil.
- [ ] Build proyek Gradle Android dan Flutter/Capacitor/React Native yang representatif.
- [ ] Instal APK pertama, lalu build ulang dengan package ID sama dan pastikan versi baru memperbarui instalasi lama.
- [ ] Uji package ID berbeda dan pastikan Android memasangnya sebagai aplikasi terpisah.
- [ ] Verifikasi SHA-256, signature APK, package ID, versionCode, label, dan ikon pada hasil build.
- [ ] Periksa warning izin sensitif di log signing; hapus izin yang tidak diperlukan dari proyek sumber.
- [ ] Jika APK/AAB membawa `.so`, pastikan ELF PT_LOAD alignment 16 KB dan AAB menunjukkan `PAGE_ALIGNMENT_16K`. Google Play menjadwalkan persyaratan 16 KB untuk update mulai 1 Februari 2027; lihat [panduan resmi Android](https://developer.android.com/guide/practices/page-sizes).
- [ ] Uji APK di perangkat Android nyata; uji AAB melalui jalur Play Console/internal testing.

## Distribusi Google Play
- [ ] Untuk aplikasi baru dan update yang dikirim mulai 31 Agustus 2026, target API minimal 36. Generator NexaBuild untuk proyek dasar sudah memakai API 36; proyek sumber yang diunggah dapat memiliki konfigurasi SDK sendiri dan harus diperiksa.
- [ ] Lengkapi Play App Signing, listing, privacy policy, Data safety, deklarasi izin, dan pengujian Play Console.
- [ ] Periksa hasil Play Protect pada perangkat. “App scan recommended” dapat muncul hanya karena aplikasi sideload belum dikenal; Play Protect meminta pemindaian. Jika muncul “App blocked to protect your device”, periksa izin `READ_SMS`, `RECEIVE_SMS`, Notification Listener, dan Accessibility pada APK sumber. Signature valid tidak menjamin peringatan aplikasi yang belum dikenal hilang.

## Catatan keamanan
- Token GitHub disimpan di `localStorage`; semua script yang berjalan pada origin PWA memiliki akses ke storage tersebut. Pertahankan dependensi CDN pada versi yang dipatok, jangan menambahkan script pihak ketiga yang tidak diaudit, dan gunakan origin deployment yang kamu kendalikan.
- Build source project menjalankan Gradle/npm/Flutter build scripts dari sumber yang dipilih di GitHub Actions. Gunakan sumber proyek yang kamu percaya dan batasi secret repo build.


## Workflow CI dashboard
- [ ] Pastikan `.github/workflows/ci.yml` berjalan pada push/PR.
- [ ] Pastikan pemeriksaan JavaScript, manifest, ikon, dan workflow embedded lulus.
- [ ] Setelah dashboard diperbarui, buka Build dan tunggu sinkronisasi template selesai sebelum dispatch pertama.
