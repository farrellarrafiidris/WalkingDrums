<?php

namespace Database\Seeders;

use App\Models\Branch;
use Illuminate\Database\Seeder;

class BranchSeeder extends Seeder
{
    /**
     * Seed initial branches: Patiunus (HQ), Depok, Ancol, Surabaya, Drumstairs, Hallf Courtyard.
     */
    public function run(): void
    {
        $branches = [
            [
                'name' => 'Walking Drums Patiunus',
                'slug' => 'patiunus',
                'type' => 'main',
                'address' => 'Jl. Pati Unus No.F4, Gunung, Kebayoran Baru, Jakarta Selatan 12120',
                'google_maps_url' => 'https://maps.google.com/?q=Walking+Drums+Patiunus+Jakarta+Selatan',
                'whatsapp_number' => '628111900201',
                'open_time_weekday' => '07:00:00',
                'close_time_weekday' => '22:00:00',
                'open_time_weekend' => '07:00:00',
                'close_time_weekend' => '23:00:00',
                'hero_image' => '/images/branches/patiunus.jpg',
                'venue_capacity_seated' => null,
                'venue_capacity_standing' => null,
                'venue_facilities' => 'Indoor AC, Semi-Outdoor Courtyard, Meeting Corner, Mushola, Parkir Valet',
                'brochure_pdf_url' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Walking Drums Depok',
                'slug' => 'depok',
                'type' => 'main',
                'address' => 'Jl. Margonda Raya No.426, Pondok Cina, Beji, Kota Depok 16424',
                'google_maps_url' => 'https://maps.google.com/?q=Walking+Drums+Margonda+Depok',
                'whatsapp_number' => '628111900202',
                'open_time_weekday' => '08:00:00',
                'close_time_weekday' => '22:00:00',
                'open_time_weekend' => '08:00:00',
                'close_time_weekend' => '23:00:00',
                'hero_image' => '/images/branches/depok.jpg',
                'venue_capacity_seated' => null,
                'venue_capacity_standing' => null,
                'venue_facilities' => 'Amphitheater Outdoor, Indoor AC, Wi-Fi Cepat, Mushola, Parkir Luas',
                'brochure_pdf_url' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Walking Drums Ancol',
                'slug' => 'ancol',
                'type' => 'main',
                'address' => 'Jl. Pantai Karnaval Ancol, Taman Impian Jaya Ancol, Jakarta Utara 14430',
                'google_maps_url' => 'https://maps.google.com/?q=Walking+Drums+By+The+Beach+Ancol',
                'whatsapp_number' => '628111900203',
                'open_time_weekday' => '08:00:00',
                'close_time_weekday' => '22:00:00',
                'open_time_weekend' => '07:00:00',
                'close_time_weekend' => '23:00:00',
                'hero_image' => '/images/branches/ancol.jpg',
                'venue_capacity_seated' => 140,
                'venue_capacity_standing' => 250,
                'venue_facilities' => 'Beachfront Deck, Sunset View, Semi-Outdoor, Mushola, Area Parkir Pantai',
                'brochure_pdf_url' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Walking Drums Surabaya',
                'slug' => 'surabaya',
                'type' => 'main',
                'address' => 'Jl. Raya Darmo Permai Selatan, Pradahkalikendal, Surabaya Barat 60226',
                'google_maps_url' => 'https://maps.google.com/?q=Walking+Drums+Surabaya',
                'whatsapp_number' => '628111900204',
                'open_time_weekday' => '07:30:00',
                'close_time_weekday' => '22:00:00',
                'open_time_weekend' => '07:30:00',
                'close_time_weekend' => '23:00:00',
                'hero_image' => '/images/branches/surabaya.jpg',
                'venue_capacity_seated' => null,
                'venue_capacity_standing' => null,
                'venue_facilities' => 'Indoor AC, Sunlit Courtyard, Private Dining Room, Mushola, Parkir',
                'brochure_pdf_url' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Drumstairs',
                'slug' => 'drumstairs',
                'type' => 'sub_brand',
                'address' => 'Lantai 2, Jl. Pati Unus No.F4, Kebayoran Baru, Jakarta Selatan 12120',
                'google_maps_url' => 'https://maps.google.com/?q=Drumstairs+Patiunus+Jakarta',
                'whatsapp_number' => '628111900205',
                'open_time_weekday' => '11:00:00',
                'close_time_weekday' => '23:00:00',
                'open_time_weekend' => '11:00:00',
                'close_time_weekend' => '00:00:00',
                'hero_image' => '/images/branches/drumstairs.jpg',
                'venue_capacity_seated' => 45,
                'venue_capacity_standing' => 80,
                'venue_facilities' => 'Upstairs Listening Lounge, Curated Coffee & Mocktail Bar, Private Gathering',
                'brochure_pdf_url' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Hallf Courtyard',
                'slug' => 'hallf-courtyard',
                'type' => 'venue',
                'address' => 'Jl. Pati Unus No.F4, Gunung, Kebayoran Baru, Jakarta Selatan 12120',
                'google_maps_url' => 'https://maps.google.com/?q=Hallf+Patiunus+Jakarta+Selatan',
                'whatsapp_number' => '628111900206',
                'open_time_weekday' => '09:00:00',
                'close_time_weekday' => '22:00:00',
                'open_time_weekend' => '09:00:00',
                'close_time_weekend' => '23:00:00',
                'hero_image' => '/images/branches/hallf-courtyard.jpg',
                'venue_capacity_seated' => 180,
                'venue_capacity_standing' => 350,
                'venue_facilities' => 'Open-Air Amphitheater, Sound System & Lighting, VIP Holding Room, Mushola, Area Parkir & Valet',
                'brochure_pdf_url' => null,
                'is_active' => true,
            ],
        ];

        foreach ($branches as $branch) {
            Branch::updateOrCreate(
                ['slug' => $branch['slug']],
                $branch,
            );
        }
    }
}
