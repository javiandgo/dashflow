<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreIndicatorEntryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'indicator_id' => ['required', 'exists:personal_indicators,id'],
            'entry_date' => ['required', 'date'],
            'value' => ['required', 'string'],
        ];
    }
}
