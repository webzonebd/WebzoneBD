<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('code', 64)->unique()->nullable();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('title_bn')->nullable();
            $table->string('title_ar')->nullable();
            $table->string('icon_name', 64)->default('Globe');
            $table->string('image')->nullable();
            $table->string('category', 64)->default('general')->index();
            $table->text('short_description');
            $table->text('short_description_bn')->nullable();
            $table->text('short_description_ar')->nullable();
            $table->longText('full_description')->nullable();
            $table->longText('full_description_bn')->nullable();
            $table->longText('full_description_ar')->nullable();
            $table->decimal('starting_price', 12, 2)->default(0.00);
            $table->json('features')->nullable();
            $table->json('features_bn')->nullable();
            $table->json('features_ar')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_featured')->default(false)->index();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
