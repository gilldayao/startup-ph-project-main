<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetMonthlyIncomeGraphJob extends Job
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

        for ($i = 0; $i < 5; $i++) {
            $startOfWeek = $today->copy()->subWeeks($i)->startOfWeek();
            $endOfWeek = $today->copy()->subWeeks($i)->endOfWeek();

            $totalIncome = Transaction::where('status', 'paid')
                ->whereBetween('date_time', [$startOfWeek, $endOfWeek])->sum('total');
            $totalIncome = number_format($totalIncome, 2, '.', '');
            $totalIncome = (float) $totalIncome;

            $formattedInterval = $startOfWeek->format('F j').' - '.$endOfWeek->format('F j');

            $formattedData[] = [
                'interval' => $formattedInterval,
                'Income' => $totalIncome,
            ];
        }

        $formattedData = array_reverse($formattedData);

        return $formattedData;
    }
}
