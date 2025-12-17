<?php

namespace App\Domains\Client\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class IndexClientExportJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Builder $clients)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $formatted = $this->clients->withCount('transactions')
            ->with(['transactions' => function ($query) {
                $query->latest();
            }])
            ->orderBy('last_name', 'asc')
            ->get(['id', 'first_name', 'middle_name', 'last_name', 'contact_number', 'created_at', 'updated_at', 'email', 'date_time'])
            ->map(function ($client) {
                return [
                    'id' => $client->id,
                    'name' => $client->getFullNameWithInitialAttribute(),
                    'number_of_transactions' => $client->transactions_count,
                    'most_recent_transaction' => $client->transactions->first() ?
                     \Carbon\Carbon::parse($client->transactions->first()->date_time)
                     : 'No transactions yet',
                    'contact_number' => $client->contact_number,
                    'email' => $client->email,
                    'full_address' => $client->full_address,
                    'created_at' => $client->created_at,
                    'updated_at' => $client->updated_at,
                    'notes' => $client->notes,
                ];
            });

        return response()->json($formatted, 200);
    }
}
