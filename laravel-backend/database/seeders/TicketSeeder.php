<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Database\Seeder;

class TicketSeeder extends Seeder
{
    public function run(): void
    {
        $customer = User::where('role', 'customer')->first();
        $admin = User::whereIn('role', ['super_admin', 'admin'])->first();
        $order = Order::where('order_number', 'WZ-SAMPLE-0001')->first();

        $ticket = Ticket::updateOrCreate(
            ['ticket_number' => 'TKT-SAMPLE-0001'],
            [
                'user_id' => $customer?->id,
                'order_id' => $order?->id,
                'assigned_to' => $admin?->id,
                'subject' => 'Installation assistance for ZoneCart Laravel script',
                'category' => 'technical',
                'priority' => 'medium',
                'message' => 'Hello WebzoneBD team, please share the recommended PHP extensions and MySQL version for deploying ZoneCart.',
                'status' => 'answered',
            ]
        );

        if ($ticket->replies()->count() === 0) {
            $ticket->replies()->create([
                'user_id' => $admin?->id,
                'sender' => 'admin',
                'message' => 'Hi! ZoneCart runs smoothly on PHP 8.2+ with MySQL 8.0+ (utf8mb4) and standard extensions: pdo_mysql, mbstring, openssl, tokenizer, xml, ctype, json, bcmath, and fileinfo.',
            ]);
        }
    }
}
