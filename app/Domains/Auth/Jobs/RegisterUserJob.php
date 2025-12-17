<?php

namespace App\Domains\Auth\Jobs;

use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Vivid\Foundation\Job;

class RegisterUserJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct()
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle(Request $request)
    {
        // Change this to a form request file
        $request->validate([
            'first_name' => ['required', 'string', 'max:40'],
            'middle_name' => ['required', 'string', 'max:40'],
            'last_name' => ['required', 'string', 'max:40'],
            'image' => ['nullable', 'string'],
            'role' => ['required'],
            'contact_number' => ['required', 'string'],
            'bio' => ['required', 'string', 'max:500'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:'.User::class],
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        $user = User::create([
            'first_name' => $request->input('first_name'),
            'middle_name' => $request->input('middle_name'),
            'last_name' => $request->input('last_name'),
            'image' => $request->input('image'),
            'role' => $request->input('role'),
            'contact_number' => $request->input('contact_number'),
            'bio' => $request->input('bio'),
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        event(new Registered($user));

        auth()->login($user);

        return response()->noContent();

    }
}
