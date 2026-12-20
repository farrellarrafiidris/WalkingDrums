<?php

namespace Tests\Feature;

use App\Models\Branch;
use App\Models\Promo;
use Database\Seeders\BranchSeeder;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\SiteSettingSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HomePageTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_seeded_branches_and_venue_with_auto_hide_empty_promos(): void
    {
        $this->seed([BranchSeeder::class, SiteSettingSeeder::class]);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Home')
                ->has('branches', 6)
                ->has('activePromos', 0)
                ->where('venue.slug', 'hallf-courtyard')
                ->where('settings.contact_email', 'info@walkingdrums.id')
            );
    }

    public function test_home_page_only_includes_active_non_expired_promos(): void
    {
        $this->seed([BranchSeeder::class, SiteSettingSeeder::class]);

        $patiunus = Branch::where('slug', 'patiunus')->firstOrFail();

        Promo::create([
            'branch_id' => $patiunus->id,
            'title' => 'Morning Coffee Set Patiunus',
            'start_date' => now('Asia/Jakarta')->subDay()->toDateString(),
            'end_date' => now('Asia/Jakarta')->addDays(7)->toDateString(),
            'is_active' => true,
        ]);

        // Expired promo — should be auto-hidden
        Promo::create([
            'branch_id' => null,
            'title' => 'Promo Kadaluarsa',
            'start_date' => now('Asia/Jakarta')->subDays(10)->toDateString(),
            'end_date' => now('Asia/Jakarta')->subDay()->toDateString(),
            'is_active' => true,
        ]);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Home')
                ->has('activePromos', 1)
                ->where('activePromos.0.title', 'Morning Coffee Set Patiunus')
            );
    }

    public function test_track_click_endpoint_persists_click_log(): void
    {
        $this->seed(DatabaseSeeder::class);

        $branch = Branch::where('slug', 'patiunus')->firstOrFail();

        $this->postJson('/track-click', [
            'branch_id' => $branch->id,
            'action_type' => 'whatsapp_reservation',
        ])
            ->assertCreated()
            ->assertJson(['status' => 'ok']);

        $this->assertDatabaseHas('click_logs', [
            'branch_id' => $branch->id,
            'action_type' => 'whatsapp_reservation',
        ]);
    }
}
