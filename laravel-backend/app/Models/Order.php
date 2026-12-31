<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Order extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'order_number',
        'tracking_id',
        'user_id',
        'product_id',
        'service_id',
        'coupon_id',
        'assigned_staff_id',
        'item_title',
        'subtotal',
        'discount_amount',
        'price',
        'currency',
        'advance_percent',
        'advance_amount',
        'due_amount',
        'payment_method',
        'payment_status',
        'status',
        'transaction_id',
        'transaction_receipt',
        'download_url',
        'is_guest',
        'customer_name',
        'customer_email',
        'customer_phone',
        'company_name',
        'company_category',
        'order_notes',
        'paid_at',
    ];

    protected function casts(): array
    {
        return [
            'subtotal' => 'decimal:2',
            'discount_amount' => 'decimal:2',
            'price' => 'decimal:2',
            'advance_amount' => 'decimal:2',
            'due_amount' => 'decimal:2',
            'is_guest' => 'boolean',
            'paid_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function coupon(): BelongsTo
    {
        return $this->belongsTo(Coupon::class);
    }

    public function assignedStaff(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_staff_id');
    }

    public function messages(): HasMany
    {
        return $this->hasMany(OrderMessage::class);
    }

    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class);
    }
}
