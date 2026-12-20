<?php

namespace Tests\Feature;

use App\Models\Branch;
use App\Models\BranchMenu;
use App\Models\MenuCategory;
use App\Models\Promo;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminCmsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_guests_are_redirected_to_admin_login(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/login')->assertOk();
    }

    public function test_super_admin_can_login_and_manage_all_cms_resources(): void
    {
        $superAdmin = User::where('email', 'admin@walkingdrums.id')->firstOrFail();

        $this->post('/admin/login', [
            'email' => $superAdmin->email,
            'password' => 'password',
        ])->assertRedirect('/admin');

        $this->actingAs($superAdmin)->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Admin/Dashboard'));

        $this->actingAs($superAdmin)->get('/admin/branches')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/categories')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/menus')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/promos')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/users')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/settings')->assertOk();

        // Create category
        $this->actingAs($superAdmin)->post('/admin/categories', [
            'name' => 'Seasonal',
            'sort_order' => 5,
        ])->assertRedirect();

        $this->assertDatabaseHas('menu_categories', ['name' => 'Seasonal']);

        // Create master menu
        $category = MenuCategory::where('name', 'Seasonal')->firstOrFail();
        $this->actingAs($superAdmin)->post('/admin/menus', [
            'category_id' => $category->id,
            'name' => 'Cold Brew Tonic',
            'description' => 'Cold brew single origin dengan tonic water.',
            'default_price' => 45000,
            'tag' => 'new',
            'is_active' => true,
        ])->assertRedirect();

        $this->assertDatabaseHas('menus', ['name' => 'Cold Brew Tonic']);

        // Update site settings
        $this->actingAs($superAdmin)->put('/admin/settings', [
            'gofood_url' => 'https://gofood.co.id/walking-drums',
            'grabfood_url' => 'https://food.grab.com/walking-drums',
            'instagram_url' => 'https://instagram.com/walkingdrums',
            'contact_email' => 'hello@walkingdrums.id',
        ])->assertRedirect();

        $this->assertDatabaseHas('site_settings', [
            'key' => 'contact_email',
            'value' => 'hello@walkingdrums.id',
        ]);
    }

    public function test_branch_admin_is_strictly_scoped_to_their_own_branch(): void
    {
        $branchAdmin = User::where('email', 'patiunus@walkingdrums.id')->firstOrFail();
        $patiunus = Branch::where('slug', 'patiunus')->firstOrFail();
        $depok = Branch::where('slug', 'depok')->firstOrFail();

        // Forbidden on Super Admin routes
        $this->actingAs($branchAdmin)->get('/admin/branches')->assertForbidden();
        $this->actingAs($branchAdmin)->get('/admin/categories')->assertForbidden();
        $this->actingAs($branchAdmin)->get('/admin/users')->assertForbidden();
        $this->actingAs($branchAdmin)->get('/admin/settings')->assertForbidden();

        // Allowed on Dashboard, Menus, Promos
        $this->actingAs($branchAdmin)->get('/admin')->assertOk();
        $this->actingAs($branchAdmin)->get('/admin/menus')->assertOk();
        $this->actingAs($branchAdmin)->get('/admin/promos')->assertOk();

        // Can toggle Sold Out on OWN branch
        $ownBranchMenu = BranchMenu::where('branch_id', $patiunus->id)->firstOrFail();
        $initialAvailability = $ownBranchMenu->is_available;

        $this->actingAs($branchAdmin)
            ->patch("/admin/menus/{$ownBranchMenu->id}/toggle")
            ->assertRedirect();

        $this->assertSame(! $initialAvailability, $ownBranchMenu->fresh()->is_available);

        // CANNOT toggle Sold Out on OTHER branch
        $otherBranchMenu = BranchMenu::where('branch_id', $depok->id)->firstOrFail();
        $this->actingAs($branchAdmin)
            ->patch("/admin/menus/{$otherBranchMenu->id}/toggle")
            ->assertForbidden();

        // CANNOT edit global promo
        $globalPromo = Promo::whereNull('branch_id')->firstOrFail();
        $this->actingAs($branchAdmin)
            ->put("/admin/promos/{$globalPromo->id}", [
                'title' => 'Hijacked Global Promo',
                'start_date' => now()->toDateString(),
                'end_date' => now()->addDays(5)->toDateString(),
                'is_active' => true,
            ])
            ->assertForbidden();

        // CAN create promo (forced to own branch_id)
        $this->actingAs($branchAdmin)
            ->post('/admin/promos', [
                'branch_id' => $depok->id, // should be overridden to Patiunus
                'title' => 'Promo Khusus Patiunus',
                'start_date' => now()->toDateString(),
                'end_date' => now()->addDays(5)->toDateString(),
                'is_active' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('promos', [
            'title' => 'Promo Khusus Patiunus',
            'branch_id' => $patiunus->id,
        ]);
    }
}
