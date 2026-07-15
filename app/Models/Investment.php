<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Investment extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'type',
        'initial_amount',
        'current_amount',
        'estimated_return',
    ];

    protected function casts(): array
    {
        return [
            'initial_amount' => 'decimal:2',
            'current_amount' => 'decimal:2',
            'estimated_return' => 'decimal:2',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function investmentUpdates(): HasMany
    {
        return $this->hasMany(InvestmentUpdate::class);
    }
}
