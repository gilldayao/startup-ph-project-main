<?php

namespace App\Devices\Staff\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Auth::user()?->isManager() ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $userId = $this->route('user') ? $this->route('user')->id : null;

        return [
            'first_name' => 'required|string|max:255',
            'middle_name' => 'nullable|string|max:255',
            'last_name' => 'required|string|max:255',
            'image' => 'nullable|image|max:10240',
            'role' => 'required|in:staff,manager',
            'contact_number' => 'required|string|max:255',
            'email' => ['required', 'string', 'email', Rule::unique('users')->ignore($userId)],
            'password' => 'required|string|min:8',
            'password_confirm' => 'required|same:password',
            'bio' => 'nullable|string',
        ];
    }
}
