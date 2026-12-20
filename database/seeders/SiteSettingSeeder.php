<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'gofood_url' => 'https://gofood.co.id/jakarta/restaurant/walking-drums-patiunus',
            'grabfood_url' => 'https://food.grab.com/id/id/restaurant/walking-drums-patiunus',
            'instagram_url' => 'https://instagram.com/walkingdrums',
            'contact_email' => 'info@walkingdrums.id',
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $value],
            );
        }
    }
}
