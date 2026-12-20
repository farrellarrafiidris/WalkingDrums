<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        $settings = SiteSetting::getAllKeyValue();

        return Inertia::render('Admin/Settings', [
            'settings' => [
                'gofood_url' => $settings['gofood_url'] ?? '',
                'grabfood_url' => $settings['grabfood_url'] ?? '',
                'instagram_url' => $settings['instagram_url'] ?? '',
                'contact_email' => $settings['contact_email'] ?? 'info@walkingdrums.id',
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'gofood_url' => ['nullable', 'url', 'max:255'],
            'grabfood_url' => ['nullable', 'url', 'max:255'],
            'instagram_url' => ['nullable', 'url', 'max:255'],
            'contact_email' => ['required', 'email', 'max:150'],
        ]);

        foreach ($validated as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $value ?? ''],
            );
        }

        return back()->with('success', 'Pengaturan website berhasil disimpan.');
    }
}
