<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DebtPayment extends Model
{
    protected $fillable = [
        'debt_id',
        'expected_amount',
        'real_amount',
        'difference',
        'difference_reason',
        'payment_date',
        'new_balance',
        'is_extraordinary',
    ];

    protected function casts(): array
    {
        return [
            'expected_amount' => 'decimal:2',
            'real_amount' => 'decimal:2',
            'difference' => 'decimal:2',
            'new_balance' => 'decimal:2',
            'payment_date' => 'date',
            'is_extraordinary' => 'boolean',
        ];
    }

    public function debt(): BelongsTo
    {
        return $this->belongsTo(Debt::class);
    }
}
