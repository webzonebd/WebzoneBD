<?php

namespace Database\Seeders;

use App\Models\Coupon;
use Illuminate\Database\Seeder;

class CouponSeeder extends Seeder
{
    public function run(): void
    {
        $coupons = [
            [
                'code' => 'WEBZONE20',
                'name' => 'WebzoneBD 20% Off',
                'discount_type' => 'percent',
                'discount_value' => 20,
                'expiry_date' => '2026-12-31',
                'usage_count' => 12,
                'status' => 'active',
            ],
            [
                'code' => 'EID2026',
                'name' => 'Eid Special Offer',
                'discount_type' => 'percent',
                'discount_value' => 15,
                'expiry_date' => '2026-06-30',
                'usage_count' => 8,
                'status' => 'active',
            ],
            [
                'code' => 'WELCOME',
                'name' => 'New Customer Welcome',
                'discount_type' => 'percent',
                'discount_value' => 10,
                'expiry_date' => '2026-12-31',
                'usage_count' => 4,
                'status' => 'active',
            ],
        ];

        foreach ($coupons as $coupon) {
            Coupon::updateOrCreate(['code' => $coupon['code']], $coupon);
        }
    }
}
