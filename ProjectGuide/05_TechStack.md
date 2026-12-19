Tech Stack & Project Structure — Walking Drums Redesign

Dokumen ini menjadi acuan teknis untuk membangun website Walking Drums menggunakan Laravel + Inertia.js + React + Tailwind CSS.

1. Tech Stack Utama

Backend: Laravel 11 / 12 (PHP 8.2+)

Bridge (Monolith SPA): Inertia.js (React) — membuat navigasi halaman depan terasa instan tanpa perlu memisahkan repository API & frontend.

Frontend: React 18/19 + TypeScript (opsional, direkomendasikan)

Styling: Tailwind CSS v3/v4 (dengan custom color tokens dari 04_Design_System_Guideline.md)

Database: MySQL / MariaDB (mengikuti skema di 03_Database_Schema.md)

Autentikasi: Laravel Breeze (Inertia + React stack)

Storage File: Laravel Storage (public disk) untuk foto cabang, foto menu, poster promo, dan file PDF brosur venue.

2. Struktur Folder Proyek

walking-drums/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Public/
│   │   │   │   ├── HomeController.php
│   │   │   │   ├── LocationController.php
│   │   │   │   ├── MenuController.php
│   │   │   │   ├── EventController.php
│   │   │   │   └── ClickLogController.php      # Endpoint ringan untuk tracking klik WA/Delivery
│   │   │   └── Admin/
│   │   │       ├── DashboardController.php
│   │   │       ├── BranchController.php
│   │   │       ├── MenuCategoryController.php
│   │   │       ├── MenuController.php          # Termasuk method toggleAvailability()
│   │   │       ├── PromoController.php
│   │   │       ├── UserController.php
│   │   │       └── SettingController.php
│   │   └── Middleware/
│   │       └── EnsureUserRole.php              # Proteksi route Super Admin vs Branch Admin
│   └── Models/
│       ├── Branch.php
│       ├── BranchMenu.php
│       ├── ClickLog.php
│       ├── Menu.php
│       ├── MenuCategory.php
│       ├── Promo.php
│       ├── SiteSetting.php
│       └── User.php
├── database/
│   ├── migrations/
│   └── seeders/
│       ├── BranchSeeder.php                    # Data awal: Patiunus, Depok, Ancol, Surabaya, Drumstairs, Hallf Courtyard
│       └── AdminUserSeeder.php                 # Akun awal Super Admin
├── resources/
│   ├── css/
│   │   └── app.css                             # Konfigurasi Tailwind + CSS variables palet warna
│   └── js/
│       ├── Components/
│       │   ├── Public/
│       │   │   ├── Navbar.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── BranchCard.jsx              # Termasuk badge Open Now/Closed
│       │   │   ├── MenuCard.jsx                # Tampilan bersih + tag minimalis
│       │   │   └── PromoBanner.jsx             # Auto-hide jika tidak ada promo aktif
│       │   └── Admin/
│       │       ├── Sidebar.jsx
│       │       ├── AvailabilityToggle.jsx      # Toggle Sold Out 1-klik
│       │       └── StatCard.jsx
│       ├── Layouts/
│       │   ├── PublicLayout.jsx
│       │   └── AdminLayout.jsx
│       └── Pages/
│           ├── Public/
│           │   ├── Home.jsx
│           │   ├── Locations/
│           │   │   ├── Index.jsx
│           │   │   └── Show.jsx
│           │   ├── Menu/
│           │   │   └── Index.jsx               # Quick Branch Switcher + filter kategori
│           │   ├── Events/
│           │   │   └── Index.jsx               # Info Hallf Courtyard + Download PDF
│           │   └── Contact.jsx
│           └── Admin/
│               ├── Dashboard.jsx               # Rekap klik WA & GoFood/GrabFood
│               ├── Branches/
│               ├── Categories/
│               ├── Menus/
│               ├── Promos/
│               ├── Users/
│               └── Settings.jsx
└── routes/
    └── web.php                                 # Definisi route Public & Admin


3. Pembagian Route Utama (routes/web.php)

Public Routes:

GET / → HomeController@index

GET /locations → LocationController@index

GET /locations/{slug} → LocationController@show

GET /menu → MenuController@index

GET /events → EventController@index

GET /contact → HomeController@contact

POST /track-click → ClickLogController@store (dipanggil sebelum redirect ke WA/GoFood/GrabFood)

Admin Routes (middleware: ['auth'], prefix /admin):

GET /admin → DashboardController@index

PATCH /admin/menus/{branchMenu}/toggle → Admin\MenuController@toggleAvailability (Toggle 1-klik)

Resource /admin/menus → Admin\MenuController

Resource /admin/promos → Admin\PromoController

Khusus super_admin: /admin/branches, /admin/categories, /admin/users, /admin/settings.

4. Konfigurasi Palet Warna di Tailwind (tailwind.config.js / app.css)

:root {
  --bg-canvas: #FAF7F2;
  --bg-surface: #F2EBE1;
  --text-primary: #1E1C1A;
  --text-muted: #6B655E;
  --border-hairline: #DDD5C9;
  --accent-brand: #C85A17;
  --accent-olive: #4F5D47;
  --status-sold-out: #8A847D;
}
