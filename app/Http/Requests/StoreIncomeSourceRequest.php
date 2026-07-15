<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreIncomeSourceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'in:recurrent,variable'],
            'amount' => ['nullable', 'numeric', 'min:0'],
            'frequency' => ['nullable', 'in:monthly,biweekly,weekly'],
            'period_start' => ['nullable', 'integer', 'min:1', 'max:31'],
            'period_end' => ['nullable', 'integer', 'min:1', 'max:31'],
        ];
    }
}
