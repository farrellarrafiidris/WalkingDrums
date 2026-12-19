<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClickLogController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'branch_id' => ['nullable', 'integer'],
            'action_type' => ['required', 'in:whatsapp_reservation,whatsapp_event,gofood,grabfood'],
        ]);

        // TODO: Persist to click_logs table after migrations are ready.
        return response()->json(['status' => 'ok']);
    }
}
