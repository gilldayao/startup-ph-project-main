<?php

namespace App\Devices\Staff\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class UpdateEmployeePasswordRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Auth::user() !== null;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'password' => 'required|string|min:8',
            'password_old' => ['nullable', 'string', function ($attribute, $value, $fail) {
                // Check if password_old matches the old password
                if (! Hash::check($value, Auth::user()->password)) {
                    $fail('The provided old password is incorrect.');
                }
            }, ],
            'password_confirm' => 'required|same:password',
        ];
    }
}
