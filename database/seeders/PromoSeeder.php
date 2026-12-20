<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\ClickLog;
use App\Models\Promo;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class PromoSeeder extends Seeder
{
    public function run(): void
    {
        $today = Carbon::now('Asia/Jakarta');
        $ancol = Branch::where('slug', 'ancol')->first();
        $patiunus = Branch::where('slug', 'patiunus')->first();

        Promo::updateOrCreate(
            ['title' => 'Morning Coffee & Pastry — Hemat 20% Sebelum 10.00 WIB'],
            [
                'branch_id' => null, // Global
                'poster_image' => '/images/branches/patiunus.jpg',
                'start_date' => $today->copy()->subDays(3)->toDateString(),
                'end_date' => $today->copy()->addDays(21)->toDateString(),
                'is_active' => true,
            ],
        );

        if ($ancol) {
            Promo::updateOrCreate(
                ['title' => 'Sunset By The Beach — Paket Sharing Berempat'],
                [
                    'branch_id' => $ancol->id,
                    'poster_image' => '/images/branches/ancol.jpg',
                    'start_date' => $today->copy()->subDays(1)->toDateString(),
                    'end_date' => $today->copy()->addDays(14)->toDateString(),
                    'is_active' => true,
                ],
            );
        }

        // One expired promo so Admin Panel clearly demonstrates Auto-Expire behavior
        if ($patiunus) {
            Promo::updateOrCreate(
                ['title' => 'Weekend Acoustic Session — Edisi Lalu'],
                [
                    'branch_id' => $patiunus->id,
                    'poster_image' => null,
                    'start_date' => $today->copy()->subDays(25)->toDateString(),
                    'end_date' => $today->copy()->subDays(5)->toDateString(),
                    'is_active' => true,
                ],
            );
        }

        // Seed lightweight click_logs if empty so Admin Dashboard Analytics has initial data
        if (ClickLog::count() === 0) {
            $branches = Branch::all();
            foreach ($branches as $index => $branch) {
                $action = $branch->type === 'venue' ? 'whatsapp_event' : 'whatsapp_reservation';
                $count = max(3, 14 - ($index * 2));
                for ($i = 0; $i < $count; $i++) {
                    ClickLog::create([
                        'branch_id' => $branch->id,
                        'action_type' => $action,
                        'clicked_at' => $today->copy()->subHours(($i * 5) + 1),
                    ]);
                }
            }

            for ($i = 0; $i < 18; $i++) {
                ClickLog::create([
                    'branch_id' => null,
                    'action_type' => $i % 2 === 0 ? 'gofood' : 'grabfood',
                    'clicked_at' => $today->copy()->subHours(($i * 4) + 2),
                ]);
            }
        }
    }
}
