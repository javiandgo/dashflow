<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAgendaTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'agenda_id' => ['exists:weekly_agendas,id'],
            'block_type' => ['required', 'in:trabajo,familia,gimnasio,zyntrapos,descanso'],
            'title' => ['required', 'string'],
            'is_recurring' => ['boolean'],
        ];
    }
}
