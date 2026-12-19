<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class LocationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Locations/Index');
    }

    public function show(string $slug): Response
    {
        return Inertia::render('Public/Locations/Show', [
            'slug' => $slug,
        ]);
    }
}
