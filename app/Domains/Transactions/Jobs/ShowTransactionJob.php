<?php

namespace App\Domains\Transactions\Jobs;

use App\Models\Transaction;
use Vivid\Foundation\Job;

class ShowTransactionJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Transaction $transaction)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $transaction = Transaction::with('client', 'modeOfPayment', 'orders.item')->find($this->transaction->id);

        if (! $transaction) {
            return response()->json(['error' => 'Transaction not found'], 404);
        }

        $userIds = $transaction->users->pluck('id')->implode(',');
        $transaction->user_id = $userIds;

        return response()->json($transaction);
    }
}
