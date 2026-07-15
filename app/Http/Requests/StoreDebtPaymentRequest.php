<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreDebtPaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'debt_id' => ['required', 'exists:debts,id'],
            'expected_amount' => ['required', 'numeric'],
            'real_amount' => ['required', 'numeric'],
            'difference_reason' => ['nullable', 'string'],
            'payment_date' => ['required', 'date'],
            'is_extraordinary' => ['boolean'],
        ];
    }
}
