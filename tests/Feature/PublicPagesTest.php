<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_locations_index_and_detail_pages_render(): void
    {
        $this->get('/locations')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Locations/Index')
                ->has('branches', 6)
            );

        $this->get('/locations/patiunus')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Locations/Show')
                ->where('branch.slug', 'patiunus')
                ->has('featuredMenus', 6)
            );
    }

    public function test_digital_menu_supports_branch_switcher_with_custom_prices(): void
    {
        $this->get('/menu?branch=ancol')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Menu/Index')
                ->where('selectedBranch.slug', 'ancol')
                ->has('categories', 4)
                ->has('menus', 19)
            );
    }

    public function test_events_and_contact_pages_render(): void
    {
        $this->get('/events')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Events/Index')
                ->where('primaryVenue.slug', 'hallf-courtyard')
            );

        $this->get('/contact')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Contact')
                ->has('branches', 6)
                ->where('settings.contact_email', 'info@walkingdrums.id')
            );
    }
}
