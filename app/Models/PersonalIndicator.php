<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PersonalIndicator extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'type',
        'icon',
        'is_system',
    ];

    protected function casts(): array
    {
        return [
            'is_system' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function indicatorEntries(): HasMany
    {
        return $this->hasMany(IndicatorEntry::class, 'indicator_id');
    }
}
