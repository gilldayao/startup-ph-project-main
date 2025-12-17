<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Client;
use Vivid\Foundation\Job;

class GetTotalClientsJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        $totalClients = Client::all()->count();

        return $totalClients;
    }
}
