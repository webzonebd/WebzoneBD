<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('username')->unique()->nullable();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('phone', 32)->nullable();
            $table->string('phone_code', 10)->nullable();
            $table->enum('role', [
                'super_admin',
                'admin',
                'content_manager',
                'order_manager',
                'support_staff',
                'editor',
                'staff',
                'customer',
                'vendor',
                'affiliate',
            ])->default('customer')->index();
            $table->string('avatar')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_social')->default(false);
            $table->string('social_provider', 32)->nullable();
            $table->enum('status', ['active', 'suspended'])->default('active')->index();
            $table->enum('preferred_currency', ['USD', 'BDT', 'SAR'])->default('USD');
            $table->string('selected_lang', 5)->default('en');
            $table->string('country', 100)->nullable();
            $table->string('timezone', 64)->default('UTC');

            // Billing details
            $table->string('company_name')->nullable();
            $table->string('tax_id', 64)->nullable();
            $table->string('billing_name')->nullable();
            $table->string('billing_street')->nullable();
            $table->string('address_line_2')->nullable();
            $table->string('billing_city', 100)->nullable();
            $table->string('billing_state', 100)->nullable();
            $table->string('billing_country', 100)->nullable();
            $table->string('billing_postal', 32)->nullable();
            $table->string('payment_method', 64)->nullable();

            // Security & notification preferences
            $table->boolean('tfa_enabled')->default(false);
            $table->boolean('email_otp_enabled')->default(false);
            $table->boolean('whatsapp_otp_enabled')->default(false);
            $table->boolean('pref_order')->default(true);
            $table->boolean('pref_milestone')->default(true);
            $table->boolean('pref_support')->default(true);
            $table->boolean('pref_renewal')->default(true);
            $table->boolean('pref_email')->default(true);
            $table->boolean('pref_invoice')->default(true);
            $table->boolean('pref_affiliate')->default(false);
            $table->boolean('pref_ticket')->default(true);
            $table->boolean('pref_marketing')->default(false);
            $table->boolean('pref_promos')->default(false);
            $table->boolean('pref_whatsapp')->default(true);

            $table->timestamp('last_login_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sessions');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('users');
    }
};
