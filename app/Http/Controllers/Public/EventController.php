<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\SiteSetting;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
    public function index(): Response
    {
        $now = Carbon::now('Asia/Jakarta');

        $venues = Branch::query()
            ->active()
            ->where(function ($query) {
                $query->where('type', 'venue')
                    ->orWhereNotNull('venue_capacity_seated')
                    ->orWhereNotNull('venue_capacity_standing');
            })
            ->orderByRaw("CASE WHEN slug = 'hallf-courtyard' THEN 0 WHEN type = 'venue' THEN 1 ELSE 2 END")
            ->orderBy('id')
            ->get()
            ->map(fn (Branch $branch) => $branch->toPublicArray($now))
            ->values();

        $settings = SiteSetting::getAllKeyValue();

        return Inertia::render('Public/Events/Index', [
            'primaryVenue' => $venues->first(),
            'otherVenues' => $venues->slice(1)->values(),
            'settings' => [
                'gofood_url' => $settings['gofood_url'] ?? null,
                'grabfood_url' => $settings['grabfood_url'] ?? null,
                'instagram_url' => $settings['instagram_url'] ?? null,
                'contact_email' => $settings['contact_email'] ?? 'info@walkingdrums.id',
            ],
        ]);
    }
}
