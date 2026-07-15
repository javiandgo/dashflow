<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InvestmentUpdate extends Model
{
    protected $fillable = [
        'investment_id',
        'previous_amount',
        'new_amount',
        'return_percentage',
        'update_date',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'previous_amount' => 'decimal:2',
            'new_amount' => 'decimal:2',
            'return_percentage' => 'decimal:2',
            'update_date' => 'date',
        ];
    }

    public function investment(): BelongsTo
    {
        return $this->belongsTo(Investment::class);
    }
}
