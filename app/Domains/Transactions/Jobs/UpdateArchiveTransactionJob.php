<?php

namespace App\Domains\Transactions\Jobs;

use App\Models\Order;
use App\Models\Transaction;
use Vivid\Foundation\Job;

class UpdateArchiveTransactionJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private string $id)
    {
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $transaction = Transaction::onlyTrashed()->findOrFail($this->id);
        $transaction->restore();
        if (! $transaction->trashed()) {
            Order::where('transaction_id', $transaction->id)->restore();
        }

        return response()->json(['message' => 'Transaction restored successfully'], 200);
    }
}
