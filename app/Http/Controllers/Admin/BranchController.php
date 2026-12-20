<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class BranchController extends Controller
{
    public function index(): Response
    {
        $branches = Branch::query()
            ->orderByRaw("CASE type WHEN 'main' THEN 1 WHEN 'sub_brand' THEN 2 WHEN 'venue' THEN 3 ELSE 4 END")
            ->orderBy('id')
            ->get()
            ->map(fn (Branch $b) => [
                'id' => $b->id,
                'name' => $b->name,
                'slug' => $b->slug,
                'type' => $b->type,
                'address' => $b->address,
                'google_maps_url' => $b->google_maps_url,
                'whatsapp_number' => $b->whatsapp_number,
                'open_time_weekday' => substr((string) $b->open_time_weekday, 0, 5),
                'close_time_weekday' => substr((string) $b->close_time_weekday, 0, 5),
                'open_time_weekend' => substr((string) $b->open_time_weekend, 0, 5),
                'close_time_weekend' => substr((string) $b->close_time_weekend, 0, 5),
                'hero_image' => $b->hero_image,
                'venue_capacity_seated' => $b->venue_capacity_seated,
                'venue_capacity_standing' => $b->venue_capacity_standing,
                'venue_facilities' => $b->venue_facilities,
                'brochure_pdf_url' => $b->brochure_pdf_url,
                'is_active' => $b->is_active,
                'is_open' => $b->isOpenNow(),
                'today_hours' => $b->todayHoursLabel(),
            ])
            ->values();

        return Inertia::render('Admin/Branches/Index', [
            'branches' => $branches,
        ]);
    }

    public function create(): Response
    {
        return $this->index();
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateBranch($request);

        $heroImage = null;
        if ($request->hasFile('hero_image_file')) {
            $path = $request->file('hero_image_file')->store('branches', 'public');
            $heroImage = Storage::url($path);
        }

        $brochurePdfUrl = null;
        if ($request->hasFile('brochure_pdf_file')) {
            $path = $request->file('brochure_pdf_file')->store('brochures', 'public');
            $brochurePdfUrl = Storage::url($path);
        }

        $branch = Branch::create([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?: Str::slug($validated['name']),
            'type' => $validated['type'],
            'address' => $validated['address'],
            'google_maps_url' => $validated['google_maps_url'],
            'whatsapp_number' => preg_replace('/\D+/', '', $validated['whatsapp_number']),
            'open_time_weekday' => $validated['open_time_weekday'],
            'close_time_weekday' => $validated['close_time_weekday'],
            'open_time_weekend' => $validated['open_time_weekend'],
            'close_time_weekend' => $validated['close_time_weekend'],
            'hero_image' => $heroImage,
            'venue_capacity_seated' => $validated['venue_capacity_seated'] ?? null,
            'venue_capacity_standing' => $validated['venue_capacity_standing'] ?? null,
            'venue_facilities' => $validated['venue_facilities'] ?? null,
            'brochure_pdf_url' => $brochurePdfUrl,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return back()->with('success', "Cabang \"{$branch->name}\" berhasil ditambahkan.");
    }

    public function edit(Branch $branch): Response
    {
        return $this->index();
    }

    public function update(Request $request, Branch $branch): RedirectResponse
    {
        $validated = $this->validateBranch($request, $branch->id);

        $heroImage = $branch->hero_image;
        if ($request->hasFile('hero_image_file')) {
            if ($heroImage && str_starts_with($heroImage, '/storage/')) {
                Storage::disk('public')->delete(substr($heroImage, strlen('/storage/')));
            }
            $path = $request->file('hero_image_file')->store('branches', 'public');
            $heroImage = Storage::url($path);
        }

        $brochurePdfUrl = $branch->brochure_pdf_url;
        if ($request->hasFile('brochure_pdf_file')) {
            if ($brochurePdfUrl && str_starts_with($brochurePdfUrl, '/storage/')) {
                Storage::disk('public')->delete(substr($brochurePdfUrl, strlen('/storage/')));
            }
            $path = $request->file('brochure_pdf_file')->store('brochures', 'public');
            $brochurePdfUrl = Storage::url($path);
        }

        $branch->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?: Str::slug($validated['name']),
            'type' => $validated['type'],
            'address' => $validated['address'],
            'google_maps_url' => $validated['google_maps_url'],
            'whatsapp_number' => preg_replace('/\D+/', '', $validated['whatsapp_number']),
            'open_time_weekday' => $validated['open_time_weekday'],
            'close_time_weekday' => $validated['close_time_weekday'],
            'open_time_weekend' => $validated['open_time_weekend'],
            'close_time_weekend' => $validated['close_time_weekend'],
            'hero_image' => $heroImage,
            'venue_capacity_seated' => $validated['venue_capacity_seated'] ?? null,
            'venue_capacity_standing' => $validated['venue_capacity_standing'] ?? null,
            'venue_facilities' => $validated['venue_facilities'] ?? null,
            'brochure_pdf_url' => $brochurePdfUrl,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return back()->with('success', "Cabang \"{$branch->name}\" berhasil diperbarui.");
    }

    public function destroy(Branch $branch): RedirectResponse
    {
        $name = $branch->name;
        if ($branch->hero_image && str_starts_with($branch->hero_image, '/storage/')) {
            Storage::disk('public')->delete(substr($branch->hero_image, strlen('/storage/')));
        }
        if ($branch->brochure_pdf_url && str_starts_with($branch->brochure_pdf_url, '/storage/')) {
            Storage::disk('public')->delete(substr($branch->brochure_pdf_url, strlen('/storage/')));
        }

        $branch->delete();

        return back()->with('success', "Cabang \"{$name}\" berhasil dihapus.");
    }

    protected function validateBranch(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => [
                'nullable',
                'string',
                'max:100',
                Rule::unique('branches', 'slug')->ignore($ignoreId),
            ],
            'type' => ['required', 'in:main,sub_brand,venue'],
            'address' => ['required', 'string'],
            'google_maps_url' => ['required', 'url', 'max:255'],
            'whatsapp_number' => ['required', 'string', 'max:20'],
            'open_time_weekday' => ['required', 'string'],
            'close_time_weekday' => ['required', 'string'],
            'open_time_weekend' => ['required', 'string'],
            'close_time_weekend' => ['required', 'string'],
            'hero_image_file' => ['nullable', 'image', 'max:4096'],
            'venue_capacity_seated' => ['nullable', 'integer', 'min:0'],
            'venue_capacity_standing' => ['nullable', 'integer', 'min:0'],
            'venue_facilities' => ['nullable', 'string'],
            'brochure_pdf_file' => ['nullable', 'mimes:pdf', 'max:10240'],
            'is_active' => ['boolean'],
        ]);
    }
}
