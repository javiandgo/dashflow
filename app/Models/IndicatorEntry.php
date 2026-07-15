<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class IndicatorEntry extends Model
{
    protected $fillable = [
        'indicator_id',
        'entry_date',
        'value',
    ];

    protected function casts(): array
    {
        return [
            'entry_date' => 'date',
        ];
    }

    public function indicator(): BelongsTo
    {
        return $this->belongsTo(PersonalIndicator::class, 'indicator_id');
    }
}
