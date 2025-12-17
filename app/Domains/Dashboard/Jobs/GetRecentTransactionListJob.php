<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetRecentTransactionListJob extends Job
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
        // Retrieve the recent transactions
        $transactions = Transaction::latest()->where('status', 'paid')->where('date_time', '<', Carbon::now())->take(5)->get();

        // Format the recent transactions into the desired array structure
        $formattedTransactions = $transactions->map(function ($transaction) {
            // Get the client name
            $clientName = $transaction->client->first_and_last_name;

            // Get the services associated with the transaction
            $services = $transaction->orders->map(function ($order) {
                return $order->item->name;
            })->implode(', ');

            // Get the total payment for the transaction
            $totalPayment = $transaction->total;

            return [
                'client_name' => $clientName,
                'services' => $services,
                'total' => number_format($totalPayment, 2),
                'date_time' => $transaction->date_time->diffForHumans(),
            ];
        })->toArray();

        return $formattedTransactions;
    }
}
