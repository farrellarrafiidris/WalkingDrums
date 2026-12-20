<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\BranchMenu;
use App\Models\MenuCategory;
use App\Models\SiteSetting;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuController extends Controller
{
    public function index(Request $request): Response
    {
        $now = Carbon::now('Asia/Jakarta');

        $branches = Branch::query()
            ->active()
            ->whereIn('type', ['main', 'sub_brand'])
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 ELSE 3 END")
            ->orderBy('id')
            ->get();

        $requestedSlug = $request->query('branch');
        $selectedBranch = $branches->firstWhere('slug', $requestedSlug) ?? $branches->first();

        $categories = MenuCategory::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get(['id', 'name', 'sort_order']);

        $menuItems = collect();

        if ($selectedBranch) {
            $menuItems = BranchMenu::query()
                ->where('branch_id', $selectedBranch->id)
                ->whereHas('menu', fn ($q) => $q->where('is_active', true))
                ->with(['menu.category'])
                ->get()
                ->sortBy(fn (BranchMenu $bm) => [
                    $bm->menu->category?->sort_order ?? 999,
                    $bm->menu->name,
                ])
                ->map(fn (BranchMenu $bm) => [
                    'id' => $bm->menu->id,
                    'branch_menu_id' => $bm->id,
                    'category_id' => $bm->menu->category_id,
                    'category_name' => $bm->menu->category?->name ?? 'Lainnya',
                    'name' => $bm->menu->name,
                    'description' => $bm->menu->description,
                    'price' => $bm->custom_price ?? $bm->menu->default_price,
                    'default_price' => $bm->menu->default_price,
                    'image_url' => $bm->menu->image_url,
                    'tag' => $bm->menu->tag,
                    'is_available' => $bm->is_available,
                ])
                ->values();
        }

        $settings = SiteSetting::getAllKeyValue();

        return Inertia::render('Public/Menu/Index', [
            'branches' => $branches->map(fn (Branch $b) => $b->toPublicArray($now))->values(),
            'selectedBranch' => $selectedBranch?->toPublicArray($now),
            'categories' => $categories,
            'menus' => $menuItems,
            'settings' => [
                'gofood_url' => $settings['gofood_url'] ?? null,
                'grabfood_url' => $settings['grabfood_url'] ?? null,
                'instagram_url' => $settings['instagram_url'] ?? null,
                'contact_email' => $settings['contact_email'] ?? 'info@walkingdrums.id',
            ],
        ]);
    }
}
