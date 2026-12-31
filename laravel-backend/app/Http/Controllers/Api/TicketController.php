<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class TicketController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = Ticket::query()->with('replies');

        if (! $user->isStaff()) {
            $query->where('user_id', $user->id);
        }

        if ($status = $request->string('status')->trim()->value()) {
            $query->where('status', $status);
        }

        return response()->json($query->latest()->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_id' => ['nullable', 'exists:orders,id'],
            'subject' => ['required', 'string', 'max:191'],
            'category' => ['required', 'string', 'max:64'],
            'priority' => ['sometimes', 'in:low,medium,high'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $ticket = Ticket::create([
            'ticket_number' => 'TKT-'.date('Ymd').'-'.Str::upper(Str::random(5)),
            'user_id' => $request->user()->id,
            'order_id' => $validated['order_id'] ?? null,
            'subject' => $validated['subject'],
            'category' => $validated['category'],
            'priority' => $validated['priority'] ?? 'medium',
            'message' => $validated['message'],
            'status' => 'open',
        ]);

        return response()->json(['data' => $ticket], 201);
    }

    public function show(Request $request, Ticket $ticket): JsonResponse
    {
        $user = $request->user();

        if (! $user->isStaff() && $ticket->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $ticket->load('replies');

        return response()->json(['data' => $ticket]);
    }

    public function reply(Request $request, Ticket $ticket): JsonResponse
    {
        $user = $request->user();

        if (! $user->isStaff() && $ticket->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $sender = $user->isStaff() ? 'admin' : 'user';

        $reply = $ticket->replies()->create([
            'user_id' => $user->id,
            'sender' => $sender,
            'message' => $validated['message'],
        ]);

        $ticket->update([
            'status' => $sender === 'admin' ? 'answered' : 'open',
        ]);

        return response()->json(['data' => $reply], 201);
    }

    public function updateStatus(Request $request, Ticket $ticket): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:open,answered,closed'],
            'assigned_to' => ['nullable', 'exists:users,id'],
        ]);

        if ($validated['status'] === 'closed') {
            $validated['closed_at'] = now();
        }

        $ticket->update($validated);

        return response()->json(['data' => $ticket->fresh()]);
    }
}
