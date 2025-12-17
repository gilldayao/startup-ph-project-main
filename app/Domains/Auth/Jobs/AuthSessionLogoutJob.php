<?php

namespace App\Domains\Auth\Jobs;

use Illuminate\Http\Request;
use Vivid\Foundation\Job;

class AuthSessionLogoutJob extends Job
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
        auth()->guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return response()->noContent();
    }
}
