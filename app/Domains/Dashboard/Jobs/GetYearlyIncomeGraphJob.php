<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetYearlyIncomeGraphJob extends Job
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
        $today = Carbon::now();
        $formattedData = [];

        // Loop back 12 months (1 year)
        for ($i = 0; $i < 12; $i++) {
            $startOfMonth = $today->copy()->subMonths($i)->startOfMonth();
            $endOfMonth = $today->copy()->subMonths($i)->endOfMonth();

            $totalIncome = Transaction::where('status', 'paid')
                ->whereBetween('date_time', [$startOfMonth, $endOfMonth])->sum('total');
            $totalIncome = number_format($totalIncome, 2, '.', '');
            $totalIncome = (float) $totalIncome;

            $formattedInterval = $startOfMonth->format('F Y');

            $formattedData[] = [
                'interval' => $formattedInterval,
                'Income' => $totalIncome,
            ];
        }

        $formattedData = array_reverse($formattedData);

        return $formattedData;
    }
}
