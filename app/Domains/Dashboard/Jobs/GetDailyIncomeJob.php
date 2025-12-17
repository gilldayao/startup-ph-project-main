<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetDailyIncomeJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        $startOfDay = Carbon::now()->startOfDay();
        $endOfDay = Carbon::now()->endOfDay();

        $transactions = Transaction::whereBetween('date_time', [$startOfDay, $endOfDay])
            ->where('status', 'paid')
            ->get();

        $totalIncome = $transactions->sum('total');

        return $totalIncome;
    }
}
