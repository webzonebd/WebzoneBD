<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'name',
        'username',
        'email',
        'password',
        'phone',
        'phone_code',
        'role',
        'avatar',
        'is_verified',
        'is_social',
        'social_provider',
        'status',
        'preferred_currency',
        'selected_lang',
        'country',
        'timezone',
        'company_name',
        'tax_id',
        'billing_name',
        'billing_street',
        'address_line_2',
        'billing_city',
        'billing_state',
        'billing_country',
        'billing_postal',
        'payment_method',
        'tfa_enabled',
        'email_otp_enabled',
        'whatsapp_otp_enabled',
        'pref_order',
        'pref_milestone',
        'pref_support',
        'pref_renewal',
        'pref_email',
        'pref_invoice',
        'pref_affiliate',
        'pref_ticket',
        'pref_marketing',
        'pref_promos',
        'pref_whatsapp',
        'last_login_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'password' => 'hashed',
            'is_verified' => 'boolean',
            'is_social' => 'boolean',
            'tfa_enabled' => 'boolean',
            'email_otp_enabled' => 'boolean',
            'whatsapp_otp_enabled' => 'boolean',
            'pref_order' => 'boolean',
            'pref_milestone' => 'boolean',
            'pref_support' => 'boolean',
            'pref_renewal' => 'boolean',
            'pref_email' => 'boolean',
            'pref_invoice' => 'boolean',
            'pref_affiliate' => 'boolean',
            'pref_ticket' => 'boolean',
            'pref_marketing' => 'boolean',
            'pref_promos' => 'boolean',
            'pref_whatsapp' => 'boolean',
        ];
    }

    public function isStaff(): bool
    {
        return in_array($this->role, [
            'super_admin',
            'admin',
            'content_manager',
            'order_manager',
            'support_staff',
            'editor',
            'staff',
        ], true);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(ProductReview::class);
    }

    public function wishlistProducts(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'wishlists')->withTimestamps();
    }
}
