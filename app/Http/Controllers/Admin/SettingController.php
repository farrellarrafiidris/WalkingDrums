<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Settings');
    }

    public function update(Request $request): RedirectResponse
    {
        return back()->with('success', 'Pengaturan berhasil disimpan.');
    }
}
