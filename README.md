# apk-ui — dashboard NexaBuild

Aplikasi web (PWA) untuk membuat APK/AAB lewat GitHub Actions langsung dari HP. Tanpa server, tanpa npm.

## Pasang sendiri (tanpa coding)
1. Buat repo GitHub baru bernama `apk-ui`, unggah semua isi folder ini.
2. Buka **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Tunggu workflow **Deploy ke GitHub Pages** selesai (±1 menit). Alamat situs: `https://USERNAME.github.io/apk-ui/`.
4. Buka alamat itu di HP, pilih **Tambahkan ke layar utama**.

## Pemakaian
1. Buat token GitHub (classic) dengan centang **repo** dan **workflow**.
2. Buka menu (ikon tiga garis), tempel token, tekan **Hubungkan**. Repo build dibuat otomatis.
3. Tab **Build**: pilih proyek (ZIP/URL/dari nol), isi nama, tekan **Build**. Unduh APK dari Riwayat.

Opsional (menu koneksi → Pengaturan lanjutan): pakai template repo orang lain (publik atau pribadi), nama repo build, public/private, dan file workflow sendiri.

## Untuk pengembang
- `apk-template/` (repo terpisah) adalah sumber workflow. Setelah mengubahnya: `python3 tools/sync_template.py` lalu commit `js/template.js`.
- `python3 tools/validate_project.py` memeriksa PWA, workflow, dan kesinkronan template. CI menjalankannya otomatis.
