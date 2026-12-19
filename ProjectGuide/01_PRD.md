Product Requirements Document (PRD) — Redesign Website Walking Drums

1. Ringkasan Proyek

Nama Proyek: Redesign Website & CMS Walking Drums (walkingdrums.id)

Gaya Visual: Earthy Modern Editorial

Target Utama: Meningkatkan citra digital brand, mempermudah konversi reservasi via WhatsApp, akses Digital Menu, dan memberikan kendali penuh ke tim kafe lewat Admin Panel (CMS) sederhana.

2. Latar Belakang & Masalah

Website lama (walkingdrums.id) terasa jadul secara visual dan kurang menonjolkan karakter fisik kafe (elemen kayu hangat, tropical urban, amphitheater, dan beachfront Ancol).

Informasi operasional (alamat cabang vs nomor WhatsApp reservasi) terpisah sehingga pengguna butuh waktu lebih lama untuk memindai.

Tidak adanya Call to Action (CTA) yang tegas di atas lipatan (above the fold) untuk menu dan reservasi.

Pengelolaan konten (menu, harga, stok, promo, jam operasional) belum bisa dilakukan secara mandiri oleh tim kafe tanpa mengubah kode.

3. Tujuan Bisnis

Menghadirkan identitas digital yang setara dengan kualitas ruang fisik tiap cabang (Patiunus, Depok, Ancol, Surabaya) dan sub-brand (Drumstairs & Hallf Courtyard).

Mempercepat jalur konversi pelanggan ke WhatsApp Reservasi cabang, Digital Menu, dan GoFood/GrabFood.

Memungkinkan tim internal mengelola konten harian (terutama status sold out menu dan promo musiman) secara mandiri dalam hitungan detik.

4. Peran Pengguna (User Roles)

Pengunjung (Customer / Public User): Mengakses informasi cabang, status buka/tutup, melihat menu digital, mengunduh brosur event, dan klik tombol reservasi WhatsApp atau delivery.

Super Admin (Owner / Manager Pusat): Mengelola seluruh cabang, semua item menu, promo global, akun admin cabang, pengaturan umum website, dan melihat seluruh analytics klik.

Branch Admin (PIC Cabang): Hanya memiliki akses untuk mengubah status stok menu (Available / Sold Out) dan promo pada cabang yang ditugaskan.

5. Ruang Lingkup Fitur (In-Scope)

A. Sisi Pengunjung (Public Website)

Home: Hero full-bleed foto suasana kafe dengan 2 CTA utama (Menu & Reservasi), sorotan cabang & sub-brand, dan slot promo aktif (hanya muncul jika ada).

Locations & Sub-brands: Kartu visual untuk Patiunus (HQ), Depok (Margonda), Ancol, Surabaya, Drumstairs, dan Hallf Courtyard. Dilengkapi:

Badge status Open Now / Closed otomatis berdasarkan jam operasional.

Alamat + tautan Google Maps.

Tombol WhatsApp Reservasi Pre-filled (format pesan otomatis terisi nama cabang).

Digital Menu:

Quick Branch Switcher untuk menyesuaikan harga/ketersediaan per cabang.

Filter kategori sederhana (Coffee, Non-Coffee, Food, Dessert, dll.).

Label teks minimalis (Signature, Spicy, Vegetarian, New).

Status ketersediaan (Available / Sold Out).

Events & Venue (Hallf Courtyard & Area Event):

Spesifikasi singkat: kapasitas duduk/berdiri dan fasilitas utama (sound system, parkir, mushola).

Tombol Download Brosur/Package (PDF) dan tombol inquiry WhatsApp/email.

Delivery & Kontak: Tautan langsung ke GoFood, GrabFood, email (info@walkingdrums.id), dan Instagram.

B. Sisi Admin (CMS Dashboard)

Autentikasi & Multi-Role Access: Login/Logout aman dengan pembedaan hak akses Super Admin dan Branch Admin.

Manajemen Menu (CRUD): Tambah, edit, hapus menu (nama, kategori, harga, foto, deskripsi singkat, tag, cabang) + Toggle "Sold Out" 1-klik langsung dari tabel.

Manajemen Cabang & Sub-brand (CRUD): Edit jam buka, nomor WhatsApp, alamat, link Google Maps, foto utama, dan unggah file PDF brosur venue.

Manajemen Promo & Event: Upload poster dan teks singkat dengan fitur Auto-Expire (otomatis tidak tampil setelah melewati tanggal berakhir).

Click Analytics Sederhana: Rekap jumlah klik tombol WhatsApp Reservasi per cabang dan GoFood/GrabFood per bulan.

Site Settings: Ubah tautan GoFood, GrabFood, email kontak, dan Instagram.

C. Teknis & SEO

Mobile-First Responsive: Optimal di layar ponsel maupun desktop.

Local SEO & Schema Markup: Struktur metadata Restaurant / CafeOrCoffeeShop per cabang agar rapi di pencarian lokal Google.

6. Batasan (Out of Scope — Fase 1)

Tidak ada transaksi, keranjang belanja, atau payment gateway di dalam website.

Pemesanan delivery tetap diarahkan ke GoFood/GrabFood.

Reservasi meja dan venue tetap diarahkan ke WhatsApp admin cabang.

7. Aturan Ketat UI/UX (Anti-AI Slop & Anti-Bloat)

Minim Teks: Tidak ada paragraf basa-basi, tagline klise, atau marketing fluff.

Zero Unnecessary Elements: Tidak ada icon spam, badge warna-warni berlebihan, drop shadow tebal, rounded ekstrem (rounded-2xl ke atas), atau gradient neon/glassmorphism.

Fokus Visual & Ruang: Mengandalkan fotografi asli kafe, whitespace lega, sudut tegas (rounded-none / rounded-sm), dan garis tipis (hairline border 1px).