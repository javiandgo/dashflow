<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AgendaTask extends Model
{
    protected $fillable = [
        'agenda_id',
        'block_type',
        'title',
        'description',
        'is_completed',
        'is_recurring',
        'scheduled_time',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_completed' => 'boolean',
            'is_recurring' => 'boolean',
            'scheduled_time' => 'datetime',
        ];
    }

    public function agenda(): BelongsTo
    {
        return $this->belongsTo(WeeklyAgenda::class, 'agenda_id');
    }
}
