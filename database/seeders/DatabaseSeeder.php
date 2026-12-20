<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            BranchSeeder::class,
            AdminUserSeeder::class,
            SiteSettingSeeder::class,
            MenuSeeder::class,
            PromoSeeder::class,
        ]);
    }
}
