<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetWeeklyTransactionsJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();
        $weeklyTransactionCount = Transaction::whereBetween('date_time', [$startOfWeek, $endOfWeek])->count();

        return $weeklyTransactionCount;
    }
}
