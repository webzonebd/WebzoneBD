<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        $customer = User::where('role', 'customer')->first();
        $product = Product::where('code', 'prod-1')->first();

        if (! $product) {
            return;
        }

        $price = $product->effectivePrice();

        Order::updateOrCreate(
            ['order_number' => 'WZ-SAMPLE-0001'],
            [
                'tracking_id' => 'TRK-WZBD1001',
                'user_id' => $customer?->id,
                'product_id' => $product->id,
                'item_title' => $product->name,
                'subtotal' => $price,
                'discount_amount' => 0.00,
                'price' => $price,
                'currency' => 'USD',
                'payment_method' => 'bKash',
                'payment_status' => 'completed',
                'status' => 'delivered',
                'transaction_id' => 'SAMPLE-TXN-1001',
                'download_url' => $product->download_url,
                'is_guest' => $customer === null,
                'customer_name' => $customer?->name ?? 'Sample Client',
                'customer_email' => $customer?->email ?? 'client@example.com',
                'customer_phone' => $customer?->phone ?? '+8801800000000',
                'order_notes' => 'Default seeded sample order.',
                'paid_at' => now(),
            ]
        );
    }
}
