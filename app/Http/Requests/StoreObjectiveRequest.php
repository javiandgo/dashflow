<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreObjectiveRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string'],
            'metric_type' => ['required', 'string'],
            'target_value' => ['required', 'numeric', 'min:0'],
            'period_type' => ['required', 'in:monthly,quarterly,yearly'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after:start_date'],
            'green_threshold' => ['integer', 'min:0', 'max:100'],
            'yellow_threshold' => ['integer', 'min:0', 'max:100'],
        ];
    }
}
