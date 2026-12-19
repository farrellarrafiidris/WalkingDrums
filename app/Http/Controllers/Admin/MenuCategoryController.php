<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Categories/Index');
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
}
