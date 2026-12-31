<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Coupon extends Model
{
    protected $fillable = [
        'code',
        'name',
        'description',
        'discount_type',
        'discount_value',
        'minimum_order',
        'maximum_discount',
        'max_uses',
        'uses_per_customer',
        'usage_count',
        'start_date',
        'expiry_date',
        'status',
        'apply_to',
    ];

    protected function casts(): array
    {
        return [
            'discount_value' => 'decimal:2',
            'minimum_order' => 'decimal:2',
            'maximum_discount' => 'decimal:2',
            'start_date' => 'date',
            'expiry_date' => 'date',
            'apply_to' => 'array',
        ];
    }

    public function isValidForAmount(float $subtotal): bool
    {
        if ($this->status !== 'active') {
            return false;
        }
        if ($this->start_date && now()->lt($this->start_date)) {
            return false;
        }
        if ($this->expiry_date && now()->gt($this->expiry_date->endOfDay())) {
            return false;
        }
        if ($this->max_uses !== null && $this->usage_count >= $this->max_uses) {
            return false;
        }
        if ($this->minimum_order !== null && $subtotal < (float) $this->minimum_order) {
            return false;
        }
        return true;
    }

    public function calculateDiscount(float $subtotal): float
    {
        $discount = $this->discount_type === 'fixed'
            ? (float) $this->discount_value
            : round($subtotal * ((float) $this->discount_value / 100), 2);

        if ($this->maximum_discount !== null) {
            $discount = min($discount, (float) $this->maximum_discount);
        }

        return min($discount, $subtotal);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
