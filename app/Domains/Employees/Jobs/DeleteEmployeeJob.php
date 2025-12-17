<?php

namespace App\Domains\Employees\Jobs;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Vivid\Foundation\Job;

class DeleteEmployeeJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private array $validatedData, private User $user)
    {
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $authenticatedUser = Auth::user();

        if ($this->user->id === $authenticatedUser->id) {
            abort(403, 'You cannot archive yourself.');
        }

        $this->user->update($this->validatedData);

        $this->user->delete();

        return response()->json($this->user, 200);
    }
}
