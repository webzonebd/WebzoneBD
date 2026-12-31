<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('code', 64)->unique()->nullable();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('name_bn')->nullable();
            $table->string('name_ar')->nullable();
            $table->string('category', 64)->index();
            $table->string('sub_category', 64)->nullable();
            $table->decimal('price', 12, 2);
            $table->decimal('discount_price', 12, 2)->nullable();
            $table->decimal('rating', 3, 2)->default(0.00);
            $table->unsignedInteger('reviews_count')->default(0);
            $table->text('description');
            $table->text('description_bn')->nullable();
            $table->text('description_ar')->nullable();
            $table->json('features')->nullable();
            $table->json('features_bn')->nullable();
            $table->json('features_ar')->nullable();
            $table->string('image')->nullable();
            $table->string('demo_url')->nullable();
            $table->string('download_url')->nullable();
            $table->json('tags')->nullable();
            $table->unsignedBigInteger('views')->default(0);
            $table->unsignedBigInteger('downloads_count')->default(0);
            $table->string('badge', 64)->nullable();
            $table->boolean('is_featured')->default(false)->index();
            $table->boolean('is_trending')->default(false)->index();
            $table->boolean('is_best_seller')->default(false)->index();
            $table->enum('license_type', ['regular', 'extended'])->default('regular');
            $table->unsignedTinyInteger('advance_percent')->nullable();
            $table->decimal('advance_amount', 12, 2)->nullable();
            $table->decimal('due_amount', 12, 2)->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
