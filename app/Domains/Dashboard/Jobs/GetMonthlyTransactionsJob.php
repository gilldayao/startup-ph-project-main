<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetMonthlyTransactionsJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        // Get the start and end dates of the current month
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        // Count transactions within the current month
        $monthlyTransactionCount = Transaction::whereBetween('date_time', [$startOfMonth, $endOfMonth])->count();

        return $monthlyTransactionCount;
    }
}
