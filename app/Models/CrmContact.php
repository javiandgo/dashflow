<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CrmContact extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'type',
        'status',
        'is_recurring',
        'license_value',
        'monthly_support',
        'next_follow_up',
        'next_action',
    ];

    protected function casts(): array
    {
        return [
            'is_recurring' => 'boolean',
            'license_value' => 'decimal:2',
            'monthly_support' => 'decimal:2',
            'next_follow_up' => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
