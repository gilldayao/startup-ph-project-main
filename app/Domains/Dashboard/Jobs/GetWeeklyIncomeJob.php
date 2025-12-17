<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetWeeklyIncomeJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();
        $transactions = Transaction::whereBetween('date_time', [$startOfWeek, $endOfWeek])
            ->where('status', 'paid')
            ->get();

        $totalIncome = $transactions->sum('total');

        return $totalIncome;
    }
}
