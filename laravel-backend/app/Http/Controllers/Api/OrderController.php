<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\Product;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = Order::query()->with(['product:id,name,slug', 'service:id,title,slug']);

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
            'product_id' => ['nullable', 'exists:products,id', 'required_without:service_id'],
            'service_id' => ['nullable', 'exists:services,id', 'required_without:product_id'],
            'coupon_code' => ['nullable', 'string', 'max:64'],
            'payment_method' => ['required', 'string', 'max:64'],
            'currency' => ['nullable', 'in:USD,BDT,SAR'],
            'transaction_id' => ['nullable', 'string', 'max:128'],
            'company_name' => ['nullable', 'string', 'max:191'],
            'company_category' => ['nullable', 'string', 'max:100'],
            'order_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $user = $request->user();

        // Compute authoritative price on the server from DB records
        $order = DB::transaction(function () use ($validated, $user) {
            $itemTitle = '';
            $subtotal = 0.0;
            $downloadUrl = null;
            $productId = $validated['product_id'] ?? null;
            $serviceId = $validated['service_id'] ?? null;

            if ($productId) {
                $product = Product::where('is_active', true)->findOrFail($productId);
                $itemTitle = $product->name;
                $subtotal = $product->effectivePrice();
                $downloadUrl = $product->download_url;
            } else {
                $service = Service::where('is_active', true)->findOrFail($serviceId);
                $itemTitle = $service->title;
                $subtotal = (float) $service->starting_price;
            }

            $couponId = null;
            $discount = 0.0;
            if (! empty($validated['coupon_code'])) {
                $coupon = Coupon::where('code', strtoupper($validated['coupon_code']))->lockForUpdate()->first();
                if ($coupon && $coupon->isValidForAmount($subtotal)) {
                    $discount = $coupon->calculateDiscount($subtotal);
                    $couponId = $coupon->id;
                    $coupon->increment('usage_count');
                }
            }

            $total = max(round($subtotal - $discount, 2), 0);

            return Order::create([
                'order_number' => 'WZ-'.date('Ymd').'-'.Str::upper(Str::random(6)),
                'tracking_id' => 'TRK-'.Str::upper(Str::random(10)),
                'user_id' => $user->id,
                'product_id' => $productId,
                'service_id' => $serviceId,
                'coupon_id' => $couponId,
                'item_title' => $itemTitle,
                'subtotal' => $subtotal,
                'discount_amount' => $discount,
                'price' => $total,
                'currency' => $validated['currency'] ?? $user->preferred_currency ?? 'USD',
                'payment_method' => $validated['payment_method'],
                'payment_status' => 'pending',
                'status' => 'pending',
                'transaction_id' => $validated['transaction_id'] ?? null,
                'download_url' => $downloadUrl,
                'is_guest' => false,
                'customer_name' => $user->name,
                'customer_email' => $user->email,
                'customer_phone' => $user->phone,
                'company_name' => $validated['company_name'] ?? $user->company_name,
                'company_category' => $validated['company_category'] ?? null,
                'order_notes' => $validated['order_notes'] ?? null,
            ]);
        });

        return response()->json(['data' => $order], 201);
    }

    public function show(Request $request, Order $order): JsonResponse
    {
        $user = $request->user();

        if (! $user->isStaff() && $order->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $order->load(['product:id,name,slug', 'service:id,title,slug', 'messages']);

        return response()->json(['data' => $order]);
    }

    public function track(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'tracking_id' => ['required', 'string', 'max:64'],
            'email' => ['required', 'string', 'email'],
        ]);

        $order = Order::query()
            ->where('tracking_id', $validated['tracking_id'])
            ->where('customer_email', strtolower($validated['email']))
            ->first(['id', 'order_number', 'tracking_id', 'item_title', 'price', 'currency', 'payment_status', 'status', 'created_at']);

        if (! $order) {
            return response()->json(['message' => 'Order not found for the provided tracking ID and email.'], 404);
        }

        return response()->json(['data' => $order]);
    }

    public function updateStatus(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'payment_status' => ['sometimes', 'in:pending,completed,failed,refunded'],
            'status' => ['sometimes', 'in:pending,processing,shipped,delivered'],
            'assigned_staff_id' => ['nullable', 'exists:users,id'],
            'order_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        if (($validated['payment_status'] ?? null) === 'completed' && ! $order->paid_at) {
            $validated['paid_at'] = now();
        }

        $order->update($validated);

        return response()->json(['data' => $order->fresh()]);
    }

    public function destroy(Order $order): JsonResponse
    {
        $order->delete();

        return response()->json(['message' => 'Order deleted successfully.']);
    }
}
