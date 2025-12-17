<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetDailyTransactionsJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        $startOfDay = Carbon::now()->startOfDay();
        $endOfDay = Carbon::now()->endOfDay();

        $dailyTransactions = Transaction::whereBetween('date_time', [$startOfDay, $endOfDay])->count();

        return $dailyTransactions;
    }
}
