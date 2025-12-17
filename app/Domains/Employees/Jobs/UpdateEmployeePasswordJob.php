<?php

namespace App\Domains\Employees\Jobs;

use App\Devices\Staff\Http\Requests\UpdateEmployeePasswordRequest;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Vivid\Foundation\Job;

class UpdateEmployeePasswordJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private User $user)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle(UpdateEmployeePasswordRequest $request)
    {
        $user = $this->user;
        $validated = $request->validated();

        $user->password = Hash::make($validated['password']);
        $user->save();

        return response()->json($user, 200);
    }
}
