<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCrmContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string'],
            'type' => ['required', 'in:prospect,client'],
            'status' => ['required', 'string'],
            'is_recurring' => ['boolean'],
            'license_value' => ['nullable', 'numeric'],
            'monthly_support' => ['nullable', 'numeric'],
        ];
    }
}
