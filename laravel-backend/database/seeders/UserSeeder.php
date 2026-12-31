<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $adminEmail = env('ADMIN_SEED_EMAIL');
        $adminPassword = env('ADMIN_SEED_PASSWORD');

        if (! empty($adminEmail) && ! empty($adminPassword)) {
            User::updateOrCreate(
                ['email' => strtolower($adminEmail)],
                [
                    'name' => env('ADMIN_SEED_NAME', 'WebzoneBD Super Admin'),
                    'username' => 'admin',
                    'password' => Hash::make($adminPassword),
                    'role' => 'super_admin',
                    'status' => 'active',
                    'is_verified' => true,
                    'email_verified_at' => now(),
                    'preferred_currency' => 'USD',
                    'selected_lang' => 'en',
                ]
            );
        } else {
            $this->command?->warn(
                'UserSeeder: Set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in .env to seed the Super Admin account.'
            );
        }

        $customerEmail = env('DEMO_CUSTOMER_SEED_EMAIL');
        $customerPassword = env('DEMO_CUSTOMER_SEED_PASSWORD');

        if (! empty($customerEmail) && ! empty($customerPassword)) {
            User::updateOrCreate(
                ['email' => strtolower($customerEmail)],
                [
                    'name' => 'Demo Customer',
                    'username' => 'customer',
                    'password' => Hash::make($customerPassword),
                    'role' => 'customer',
                    'status' => 'active',
                    'is_verified' => true,
                    'email_verified_at' => now(),
                    'preferred_currency' => 'BDT',
                    'selected_lang' => 'bn',
                ]
            );
        } else {
            $this->command?->info(
                'UserSeeder: Skipping optional demo customer (set DEMO_CUSTOMER_SEED_EMAIL and DEMO_CUSTOMER_SEED_PASSWORD in .env if needed).'
            );
        }
    }
}
