<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\BranchMenu;
use App\Models\ClickLog;
use App\Models\Promo;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $isSuperAdmin = $user->isSuperAdmin();
        $branchId = $isSuperAdmin ? null : $user->branch_id;

        $monthStart = Carbon::now('Asia/Jakarta')->startOfMonth();

        $clicksBase = ClickLog::query()
            ->where('clicked_at', '>=', $monthStart);

        $waReservationClicks = (clone $clicksBase)
            ->where('action_type', 'whatsapp_reservation')
            ->when($branchId, fn ($q) => $q->where('branch_id', $branchId))
            ->count();

        $waEventClicks = (clone $clicksBase)
            ->where('action_type', 'whatsapp_event')
            ->when($branchId, fn ($q) => $q->where('branch_id', $branchId))
            ->count();

        $gofoodClicks = (clone $clicksBase)
            ->where('action_type', 'gofood')
            ->when($branchId, fn ($q) => $q->where(fn ($sub) => $sub->where('branch_id', $branchId)->orWhereNull('branch_id')))
            ->count();

        $grabfoodClicks = (clone $clicksBase)
            ->where('action_type', 'grabfood')
            ->when($branchId, fn ($q) => $q->where(fn ($sub) => $sub->where('branch_id', $branchId)->orWhereNull('branch_id')))
            ->count();

        $soldOutMenus = BranchMenu::query()
            ->where('is_available', false)
            ->when($branchId, fn ($q) => $q->where('branch_id', $branchId))
            ->whereHas('menu', fn ($q) => $q->where('is_active', true))
            ->with(['branch:id,name,slug', 'menu:id,name,category_id', 'menu.category:id,name'])
            ->get()
            ->map(fn (BranchMenu $bm) => [
                'id' => $bm->id,
                'menu_name' => $bm->menu?->name,
                'category_name' => $bm->menu?->category?->name,
                'branch_name' => $bm->branch?->name,
                'is_available' => $bm->is_available,
            ])
            ->values();

        $activePromos = Promo::query()
            ->active()
            ->when($branchId, fn ($q) => $q->where(fn ($sub) => $sub->whereNull('branch_id')->orWhere('branch_id', $branchId)))
            ->with('branch:id,name')
            ->orderBy('end_date')
            ->get()
            ->map(fn (Promo $promo) => [
                'id' => $promo->id,
                'title' => $promo->title,
                'branch_name' => $promo->branch?->name ?? 'Semua Cabang',
                'end_date' => $promo->end_date?->translatedFormat('d M Y'),
            ])
            ->values();

        $branchStats = Branch::query()
            ->when($branchId, fn ($q) => $q->where('id', $branchId))
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 WHEN 'venue' THEN 3 ELSE 4 END")
            ->orderBy('id')
            ->withCount([
                'clickLogs as wa_reservation_count' => fn ($q) => $q
                    ->where('action_type', 'whatsapp_reservation')
                    ->where('clicked_at', '>=', $monthStart),
                'clickLogs as wa_event_count' => fn ($q) => $q
                    ->where('action_type', 'whatsapp_event')
                    ->where('clicked_at', '>=', $monthStart),
                'branchMenus as sold_out_count' => fn ($q) => $q->where('is_available', false),
            ])
            ->get()
            ->map(fn (Branch $b) => [
                'id' => $b->id,
                'name' => $b->name,
                'type' => $b->type,
                'wa_reservation_count' => $b->wa_reservation_count,
                'wa_event_count' => $b->wa_event_count,
                'sold_out_count' => $b->sold_out_count,
                'is_open' => $b->isOpenNow(),
            ])
            ->values();

        return Inertia::render('Admin/Dashboard', [
            'monthLabel' => Carbon::now('Asia/Jakarta')->translatedFormat('F Y'),
            'stats' => [
                'wa_reservation' => $waReservationClicks,
                'wa_event' => $waEventClicks,
                'delivery_total' => $gofoodClicks + $grabfoodClicks,
                'gofood' => $gofoodClicks,
                'grabfood' => $grabfoodClicks,
                'sold_out_total' => $soldOutMenus->count(),
                'active_promos_total' => $activePromos->count(),
            ],
            'branchStats' => $branchStats,
            'soldOutMenus' => $soldOutMenus,
            'activePromos' => $activePromos,
        ]);
    }
}
