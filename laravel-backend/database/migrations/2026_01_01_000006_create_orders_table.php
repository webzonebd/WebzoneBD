<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number', 64)->unique();
            $table->string('tracking_id', 64)->unique();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('product_id')->nullable()->constrained('products')->nullOnDelete();
            $table->foreignId('service_id')->nullable()->constrained('services')->nullOnDelete();
            $table->foreignId('coupon_id')->nullable()->constrained('coupons')->nullOnDelete();
            $table->foreignId('assigned_staff_id')->nullable()->constrained('users')->nullOnDelete();

            $table->string('item_title');
            $table->decimal('subtotal', 12, 2);
            $table->decimal('discount_amount', 12, 2)->default(0.00);
            $table->decimal('price', 12, 2);
            $table->enum('currency', ['USD', 'BDT', 'SAR'])->default('USD');
            $table->unsignedTinyInteger('advance_percent')->nullable();
            $table->decimal('advance_amount', 12, 2)->nullable();
            $table->decimal('due_amount', 12, 2)->nullable();

            $table->string('payment_method', 64);
            $table->enum('payment_status', ['pending', 'completed', 'failed', 'refunded'])->default('pending')->index();
            $table->enum('status', ['pending', 'processing', 'shipped', 'delivered'])->default('pending')->index();
            $table->string('transaction_id', 128)->nullable()->index();
            $table->string('transaction_receipt')->nullable();
            $table->string('download_url')->nullable();

            // Customer / guest details
            $table->boolean('is_guest')->default(false);
            $table->string('customer_name')->nullable();
            $table->string('customer_email')->nullable()->index();
            $table->string('customer_phone', 32)->nullable();
            $table->string('company_name')->nullable();
            $table->string('company_category', 100)->nullable();
            $table->text('order_notes')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
