<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\BranchMenu;
use App\Models\Promo;
use App\Models\SiteSetting;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class LocationController extends Controller
{
    public function index(): Response
    {
        $now = Carbon::now('Asia/Jakarta');

        $branches = Branch::query()
            ->active()
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 WHEN 'venue' THEN 3 ELSE 4 END")
            ->orderBy('id')
            ->get()
            ->map(fn (Branch $branch) => $branch->toPublicArray($now))
            ->values();

        $settings = SiteSetting::getAllKeyValue();

        return Inertia::render('Public/Locations/Index', [
            'branches' => $branches,
            'serverTimeWib' => $now->format('H.i').' WIB',
            'settings' => [
                'gofood_url' => $settings['gofood_url'] ?? null,
                'grabfood_url' => $settings['grabfood_url'] ?? null,
                'instagram_url' => $settings['instagram_url'] ?? null,
                'contact_email' => $settings['contact_email'] ?? 'info@walkingdrums.id',
            ],
        ]);
    }

    public function show(string $slug): Response
    {
        $now = Carbon::now('Asia/Jakarta');

        $branch = Branch::query()
            ->active()
            ->where('slug', $slug)
            ->firstOrFail();

        $promos = Promo::query()
            ->active()
            ->where(function ($query) use ($branch) {
                $query->whereNull('branch_id')
                    ->orWhere('branch_id', $branch->id);
            })
            ->with('branch:id,name,slug')
            ->orderBy('end_date')
            ->get()
            ->map(fn (Promo $promo) => [
                'id' => $promo->id,
                'title' => $promo->title,
                'poster_image' => $promo->poster_image,
                'branch_name' => $promo->branch?->name ?? 'Semua Cabang',
                'branch_slug' => $promo->branch?->slug,
                'end_date' => $promo->end_date?->translatedFormat('d M Y'),
            ])
            ->values();

        $featuredMenus = BranchMenu::query()
            ->where('branch_id', $branch->id)
            ->whereHas('menu', fn ($q) => $q->where('is_active', true))
            ->with(['menu.category'])
            ->get()
            ->sortByDesc(fn (BranchMenu $bm) => $bm->menu->tag === 'signature' ? 1 : 0)
            ->take(6)
            ->map(fn (BranchMenu $bm) => [
                'id' => $bm->menu->id,
                'name' => $bm->menu->name,
                'description' => $bm->menu->description,
                'category_name' => $bm->menu->category?->name,
                'price' => $bm->custom_price ?? $bm->menu->default_price,
                'tag' => $bm->menu->tag,
                'is_available' => $bm->is_available,
                'image_url' => $bm->menu->image_url,
            ])
            ->values();

        $otherBranches = Branch::query()
            ->active()
            ->where('id', '!=', $branch->id)
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 WHEN 'venue' THEN 3 ELSE 4 END")
            ->orderBy('id')
            ->get()
            ->map(fn (Branch $b) => $b->toPublicArray($now))
            ->values();

        $settings = SiteSetting::getAllKeyValue();

        return Inertia::render('Public/Locations/Show', [
            'branch' => $branch->toPublicArray($now),
            'promos' => $promos,
            'featuredMenus' => $featuredMenus,
            'otherBranches' => $otherBranches,
            'serverTimeWib' => $now->format('H.i').' WIB',
            'settings' => [
                'gofood_url' => $settings['gofood_url'] ?? null,
                'grabfood_url' => $settings['grabfood_url'] ?? null,
                'instagram_url' => $settings['instagram_url'] ?? null,
                'contact_email' => $settings['contact_email'] ?? 'info@walkingdrums.id',
            ],
        ]);
    }
}
