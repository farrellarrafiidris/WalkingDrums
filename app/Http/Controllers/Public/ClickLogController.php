<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\ClickLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClickLogController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'branch_id' => ['nullable', 'integer', 'exists:branches,id'],
            'action_type' => ['required', 'in:whatsapp_reservation,whatsapp_event,gofood,grabfood'],
        ]);

        ClickLog::create([
            'branch_id' => $validated['branch_id'] ?? null,
            'action_type' => $validated['action_type'],
            'clicked_at' => now(),
        ]);

        return response()->json(['status' => 'ok'], 201);
    }
}
