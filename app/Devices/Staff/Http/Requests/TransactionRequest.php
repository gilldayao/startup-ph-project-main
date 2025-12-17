<?php

namespace App\Devices\Staff\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class TransactionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // return Auth::user()?->isManager() ?? false;
        return Auth::check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'slug' => 'nullable|string',
            'ref_number' => 'nullable|string',
            'status' => 'required|string',
            'notes' => 'nullable|string',
            'additional' => 'nullable|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'user_id' => 'required',
            'client_id' => 'required|exists:clients,id',
            'mode_of_payment_id' => 'required|exists:mode_of_payments,id',
            'total' => 'required|numeric|min:0',
            'date_time' => 'required|date|date_format:Y-m-d H:i:s',
            'service_id' => 'nullable',
            'order_payment' => 'required|numeric|min:0',
            'items_json' => 'required',
        ];
    }
}
