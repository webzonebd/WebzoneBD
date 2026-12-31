<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'code',
        'slug',
        'name',
        'name_bn',
        'name_ar',
        'category',
        'sub_category',
        'price',
        'discount_price',
        'rating',
        'reviews_count',
        'description',
        'description_bn',
        'description_ar',
        'features',
        'features_bn',
        'features_ar',
        'image',
        'demo_url',
        'download_url',
        'tags',
        'views',
        'downloads_count',
        'badge',
        'is_featured',
        'is_trending',
        'is_best_seller',
        'license_type',
        'advance_percent',
        'advance_amount',
        'due_amount',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'discount_price' => 'decimal:2',
            'rating' => 'decimal:2',
            'advance_amount' => 'decimal:2',
            'due_amount' => 'decimal:2',
            'features' => 'array',
            'features_bn' => 'array',
            'features_ar' => 'array',
            'tags' => 'array',
            'is_featured' => 'boolean',
            'is_trending' => 'boolean',
            'is_best_seller' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function effectivePrice(): float
    {
        return (float) ($this->discount_price !== null && $this->discount_price > 0
            ? $this->discount_price
            : $this->price);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(ProductReview::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
