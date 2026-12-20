<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\BranchMenu;
use App\Models\Menu;
use App\Models\MenuCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class MenuController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $isSuperAdmin = $user->isSuperAdmin();

        $branches = Branch::query()
            ->whereIn('type', ['main', 'sub_brand'])
            ->when(! $isSuperAdmin, fn ($q) => $q->where('id', $user->branch_id))
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 ELSE 3 END")
            ->orderBy('id')
            ->get(['id', 'name', 'slug', 'type']);

        $selectedBranchId = $isSuperAdmin
            ? (int) ($request->query('branch_id') ?: ($branches->first()?->id ?? 0))
            : (int) ($user->branch_id ?? 0);

        $categories = MenuCategory::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get(['id', 'name', 'sort_order']);

        $branchMenus = BranchMenu::query()
            ->where('branch_id', $selectedBranchId)
            ->with(['menu.category', 'menu.branchMenus:id,menu_id,branch_id'])
            ->get()
            ->filter(fn (BranchMenu $bm) => $bm->menu !== null)
            ->sortBy(fn (BranchMenu $bm) => [
                $bm->menu->category?->sort_order ?? 999,
                $bm->menu->name,
            ])
            ->map(fn (BranchMenu $bm) => [
                'id' => $bm->id,
                'branch_id' => $bm->branch_id,
                'menu_id' => $bm->menu->id,
                'category_id' => $bm->menu->category_id,
                'category_name' => $bm->menu->category?->name ?? 'Lainnya',
                'name' => $bm->menu->name,
                'description' => $bm->menu->description,
                'default_price' => $bm->menu->default_price,
                'custom_price' => $bm->custom_price,
                'effective_price' => $bm->custom_price ?? $bm->menu->default_price,
                'image_url' => $bm->menu->image_url,
                'tag' => $bm->menu->tag,
                'is_active' => $bm->menu->is_active,
                'is_available' => $bm->is_available,
                'assigned_branch_ids' => $bm->menu->branchMenus->pluck('branch_id')->values()->all(),
            ])
            ->values();

        return Inertia::render('Admin/Menus/Index', [
            'isSuperAdmin' => $isSuperAdmin,
            'branches' => $branches,
            'selectedBranchId' => $selectedBranchId,
            'categories' => $categories,
            'branchMenus' => $branchMenus,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()->isSuperAdmin(), 403);

        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:menu_categories,id'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:255'],
            'default_price' => ['required', 'integer', 'min:0'],
            'tag' => ['required', 'in:none,signature,spicy,vegetarian,new'],
            'is_active' => ['boolean'],
            'image' => ['nullable', 'image', 'max:3072'],
            'branch_ids' => ['nullable', 'array'],
            'branch_ids.*' => ['integer', 'exists:branches,id'],
            'current_branch_id' => ['nullable', 'integer', 'exists:branches,id'],
            'custom_price' => ['nullable', 'integer', 'min:0'],
        ]);

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('menus', 'public');
            $imageUrl = Storage::url($path);
        }

        $menu = Menu::create([
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'default_price' => $validated['default_price'],
            'image_url' => $imageUrl,
            'tag' => $validated['tag'],
            'is_active' => $validated['is_active'] ?? true,
        ]);

        $branchIds = ! empty($validated['branch_ids'])
            ? $validated['branch_ids']
            : Branch::whereIn('type', ['main', 'sub_brand'])->pluck('id')->all();

        $currentBranchId = isset($validated['current_branch_id']) ? (int) $validated['current_branch_id'] : null;

        foreach ($branchIds as $branchId) {
            BranchMenu::create([
                'branch_id' => $branchId,
                'menu_id' => $menu->id,
                'custom_price' => ($currentBranchId && (int) $branchId === $currentBranchId)
                    ? ($validated['custom_price'] ?? null)
                    : null,
                'is_available' => true,
            ]);
        }

        return back()->with('success', "Menu \"{$menu->name}\" berhasil ditambahkan.");
    }

    public function update(Request $request, Menu $menu): RedirectResponse
    {
        abort_unless($request->user()->isSuperAdmin(), 403);

        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:menu_categories,id'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:255'],
            'default_price' => ['required', 'integer', 'min:0'],
            'tag' => ['required', 'in:none,signature,spicy,vegetarian,new'],
            'is_active' => ['boolean'],
            'image' => ['nullable', 'image', 'max:3072'],
            'branch_ids' => ['nullable', 'array'],
            'branch_ids.*' => ['integer', 'exists:branches,id'],
            'current_branch_id' => ['nullable', 'integer', 'exists:branches,id'],
            'custom_price' => ['nullable', 'integer', 'min:0'],
        ]);

        $imageUrl = $menu->image_url;
        if ($request->hasFile('image')) {
            if ($imageUrl && str_starts_with($imageUrl, '/storage/')) {
                Storage::disk('public')->delete(substr($imageUrl, strlen('/storage/')));
            }
            $path = $request->file('image')->store('menus', 'public');
            $imageUrl = Storage::url($path);
        }

        $menu->update([
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'default_price' => $validated['default_price'],
            'image_url' => $imageUrl,
            'tag' => $validated['tag'],
            'is_active' => $validated['is_active'] ?? true,
        ]);

        if (isset($validated['branch_ids'])) {
            $newIds = array_map('intval', $validated['branch_ids']);
            BranchMenu::where('menu_id', $menu->id)
                ->whereNotIn('branch_id', $newIds)
                ->delete();

            foreach ($newIds as $bId) {
                BranchMenu::firstOrCreate(
                    ['branch_id' => $bId, 'menu_id' => $menu->id],
                    ['is_available' => true],
                );
            }
        }

        if (! empty($validated['current_branch_id'])) {
            BranchMenu::where('menu_id', $menu->id)
                ->where('branch_id', $validated['current_branch_id'])
                ->update([
                    'custom_price' => $validated['custom_price'] ?? null,
                ]);
        }

        return back()->with('success', "Menu \"{$menu->name}\" berhasil diperbarui.");
    }

    public function destroy(Request $request, Menu $menu): RedirectResponse
    {
        abort_unless($request->user()->isSuperAdmin(), 403);

        $name = $menu->name;
        if ($menu->image_url && str_starts_with($menu->image_url, '/storage/')) {
            Storage::disk('public')->delete(substr($menu->image_url, strlen('/storage/')));
        }

        $menu->delete();

        return back()->with('success', "Menu \"{$name}\" berhasil dihapus.");
    }

    public function toggleAvailability(Request $request, BranchMenu $branchMenu): RedirectResponse
    {
        $user = $request->user();

        if (! $user->isSuperAdmin() && (int) $branchMenu->branch_id !== (int) $user->branch_id) {
            abort(403, 'Anda hanya dapat mengubah ketersediaan menu cabang yang ditugaskan.');
        }

        $branchMenu->update([
            'is_available' => ! $branchMenu->is_available,
        ]);

        $statusText = $branchMenu->is_available ? 'Tersedia' : 'Sold Out';

        return back()->with('success', "Status menu diperbarui menjadi {$statusText}.");
    }
}
