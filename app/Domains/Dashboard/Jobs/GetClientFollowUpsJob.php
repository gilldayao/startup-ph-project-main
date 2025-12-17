<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Client;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetClientFollowUpsJob extends Job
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
    public function handle()
    {
        // Retrieve clients who have had at least one transaction
        $clients = Client::whereHas('transactions')
            ->whereDoesntHave('transactions', function ($query) {
                $query->where('date_time', '>=', Carbon::now()->subMonths(1));
            })
            ->get();

        // Format the client follow-up data into the desired array structure
        $clientFollowUps = $clients->map(function ($client) {
            // Get the last transaction date
            $lastTransactionDate = $client->transactions->max('date_time')->format('M j, Y, g:i A');

            return [
                'client_name' => $client->first_and_last_name,
                'last_transaction_date' => $lastTransactionDate,
            ];
        })->toArray();

        return $clientFollowUps;
    }
}
