<?php

namespace App\Domains\Employees\Jobs;

use App\Models\User;
use Illuminate\Support\Arr;
use Vivid\Foundation\Job;

class AddEmployeeJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private array $validatedData)
    {

    }

    /**
     * Execute the job.
     */
    public function handle()
    {
        $userData = Arr::except($this->validatedData, 'password_confirm');

        $user = User::create($userData);

        return response()->json($user, 201);
    }
}
