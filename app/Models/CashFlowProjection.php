<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CashFlowProjection extends Model
{
    protected $fillable = [
        'user_id',
        'month',
        'initial_balance',
        'total_income',
        'total_expenses',
        'debt_payments',
        'extraordinary_payments',
        'final_balance',
        'is_actual',
    ];

    protected function casts(): array
    {
        return [
            'initial_balance' => 'decimal:2',
            'total_income' => 'decimal:2',
            'total_expenses' => 'decimal:2',
            'debt_payments' => 'decimal:2',
            'extraordinary_payments' => 'decimal:2',
            'final_balance' => 'decimal:2',
            'month' => 'date',
            'is_actual' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
