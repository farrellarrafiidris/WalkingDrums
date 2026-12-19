<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BranchMenu;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Menus/Index');
    }

    public function store(Request $request): RedirectResponse
    {
        return back();
    }

    public function update(Request $request, string $id): RedirectResponse
    {
        return back();
    }

    public function destroy(string $id): RedirectResponse
    {
        return back();
    }

    public function toggleAvailability(BranchMenu $branchMenu): RedirectResponse
    {
        $branchMenu->update([
            'is_available' => ! $branchMenu->is_available,
        ]);

        return back()->with('success', 'Status ketersediaan menu diperbarui.');
    }
}
