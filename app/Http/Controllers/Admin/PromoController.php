<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\Promo;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PromoController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $isSuperAdmin = $user->isSuperAdmin();
        $today = Carbon::now('Asia/Jakarta')->toDateString();

        $branches = Branch::query()
            ->when(! $isSuperAdmin, fn ($q) => $q->where('id', $user->branch_id))
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 WHEN 'venue' THEN 3 ELSE 4 END")
            ->orderBy('id')
            ->get(['id', 'name', 'slug']);

        $promos = Promo::query()
            ->with('branch:id,name')
            ->when(! $isSuperAdmin, function ($query) use ($user) {
                $query->where(function ($sub) use ($user) {
                    $sub->where('branch_id', $user->branch_id)
                        ->orWhereNull('branch_id');
                });
            })
            ->orderByDesc('end_date')
            ->orderByDesc('id')
            ->get()
            ->map(function (Promo $promo) use ($today, $isSuperAdmin, $user) {
                $start = $promo->start_date?->toDateString();
                $end = $promo->end_date?->toDateString();

                if (! $promo->is_active) {
                    $status = 'inactive';
                } elseif ($end && $end < $today) {
                    $status = 'expired';
                } elseif ($start && $start > $today) {
                    $status = 'scheduled';
                } else {
                    $status = 'active';
                }

                return [
                    'id' => $promo->id,
                    'branch_id' => $promo->branch_id,
                    'branch_name' => $promo->branch?->name ?? 'Semua Cabang (Global)',
                    'title' => $promo->title,
                    'poster_image' => $promo->poster_image,
                    'start_date' => $start,
                    'end_date' => $end,
                    'start_date_label' => $promo->start_date?->translatedFormat('d M Y'),
                    'end_date_label' => $promo->end_date?->translatedFormat('d M Y'),
                    'is_active' => $promo->is_active,
                    'status' => $status,
                    'can_manage' => $isSuperAdmin || ((int) $promo->branch_id === (int) $user->branch_id),
                ];
            })
            ->values();

        return Inertia::render('Admin/Promos/Index', [
            'isSuperAdmin' => $isSuperAdmin,
            'branches' => $branches,
            'promos' => $promos,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();
        $isSuperAdmin = $user->isSuperAdmin();

        $validated = $request->validate([
            'branch_id' => ['nullable', 'integer', 'exists:branches,id'],
            'title' => ['required', 'string', 'max:150'],
            'poster' => ['nullable', 'image', 'max:4096'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'is_active' => ['boolean'],
        ]);

        $branchId = $isSuperAdmin ? ($validated['branch_id'] ?? null) : $user->branch_id;

        $posterUrl = null;
        if ($request->hasFile('poster')) {
            $path = $request->file('poster')->store('promos', 'public');
            $posterUrl = Storage::url($path);
        }

        Promo::create([
            'branch_id' => $branchId,
            'title' => $validated['title'],
            'poster_image' => $posterUrl,
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return back()->with('success', 'Promo berhasil ditambahkan.');
    }

    public function update(Request $request, Promo $promo): RedirectResponse
    {
        $user = $request->user();
        $isSuperAdmin = $user->isSuperAdmin();

        if (! $isSuperAdmin && (int) $promo->branch_id !== (int) $user->branch_id) {
            abort(403, 'Anda hanya dapat mengubah promo cabang yang ditugaskan.');
        }

        $validated = $request->validate([
            'branch_id' => ['nullable', 'integer', 'exists:branches,id'],
            'title' => ['required', 'string', 'max:150'],
            'poster' => ['nullable', 'image', 'max:4096'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'is_active' => ['boolean'],
        ]);

        $posterUrl = $promo->poster_image;
        if ($request->hasFile('poster')) {
            if ($posterUrl && str_starts_with($posterUrl, '/storage/')) {
                Storage::disk('public')->delete(substr($posterUrl, strlen('/storage/')));
            }
            $path = $request->file('poster')->store('promos', 'public');
            $posterUrl = Storage::url($path);
        }

        $promo->update([
            'branch_id' => $isSuperAdmin ? ($validated['branch_id'] ?? null) : $user->branch_id,
            'title' => $validated['title'],
            'poster_image' => $posterUrl,
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return back()->with('success', 'Promo berhasil diperbarui.');
    }

    public function destroy(Request $request, Promo $promo): RedirectResponse
    {
        $user = $request->user();

        if (! $user->isSuperAdmin() && (int) $promo->branch_id !== (int) $user->branch_id) {
            abort(403, 'Anda hanya dapat menghapus promo cabang yang ditugaskan.');
        }

        if ($promo->poster_image && str_starts_with($promo->poster_image, '/storage/')) {
            Storage::disk('public')->delete(substr($promo->poster_image, strlen('/storage/')));
        }

        $promo->delete();

        return back()->with('success', 'Promo berhasil dihapus.');
    }
}
