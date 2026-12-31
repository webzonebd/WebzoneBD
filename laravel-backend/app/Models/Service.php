<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'code',
        'slug',
        'title',
        'title_bn',
        'title_ar',
        'icon_name',
        'image',
        'category',
        'short_description',
        'short_description_bn',
        'short_description_ar',
        'full_description',
        'full_description_bn',
        'full_description_ar',
        'starting_price',
        'features',
        'features_bn',
        'features_ar',
        'sort_order',
        'is_featured',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'starting_price' => 'decimal:2',
            'features' => 'array',
            'features_bn' => 'array',
            'features_ar' => 'array',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
