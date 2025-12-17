<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetMonthlyIncomeJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        // Get the start and end dates of the current month
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        // Fetch all transactions within the current month
        $transactions = Transaction::whereBetween('date_time', [$startOfMonth, $endOfMonth])
            ->where('status', 'paid')
            ->get();

        // Calculate the total income
        $totalIncome = $transactions->sum('total');

        return $totalIncome;
    }
}
