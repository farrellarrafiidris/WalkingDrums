<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\Promo;
use App\Models\SiteSetting;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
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

        $activePromos = Promo::query()
            ->active()
            ->with('branch:id,name,slug')
            ->orderBy('end_date')
            ->get()
            ->map(fn (Promo $promo) => [
                'id' => $promo->id,
                'title' => $promo->title,
                'poster_image' => $promo->poster_image,
                'branch_name' => $promo->branch?->name ?? 'Semua Cabang',
                'branch_slug' => $promo->branch?->slug,
                'start_date' => $promo->start_date?->translatedFormat('d M Y'),
                'end_date' => $promo->end_date?->translatedFormat('d M Y'),
            ])
            ->values();

        $settings = $this->publicSettings();

        $venue = $branches->firstWhere('slug', 'hallf-courtyard')
            ?? $branches->firstWhere('type', 'venue');

        return Inertia::render('Public/Home', [
            'branches' => $branches,
            'activePromos' => $activePromos,
            'venue' => $venue,
            'settings' => $settings,
            'serverTimeWib' => $now->format('H.i').' WIB',
        ]);
    }

    public function contact(): Response
    {
        $now = Carbon::now('Asia/Jakarta');

        $branches = Branch::query()
            ->active()
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 WHEN 'venue' THEN 3 ELSE 4 END")
            ->orderBy('id')
            ->get()
            ->map(fn (Branch $branch) => $branch->toPublicArray($now))
            ->values();

        return Inertia::render('Public/Contact', [
            'branches' => $branches,
            'settings' => $this->publicSettings(),
            'serverTimeWib' => $now->format('H.i').' WIB',
        ]);
    }

    protected function publicSettings(): array
    {
        $settings = SiteSetting::getAllKeyValue();

        return [
            'gofood_url' => $settings['gofood_url'] ?? null,
            'grabfood_url' => $settings['grabfood_url'] ?? null,
            'instagram_url' => $settings['instagram_url'] ?? null,
            'contact_email' => $settings['contact_email'] ?? 'info@walkingdrums.id',
        ];
    }
}
