<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Illuminate\Support\Carbon;
use Vivid\Foundation\Job;

class GetWeeklyIncomeGraphJob extends Job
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
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();
        $formattedData = [];

        for ($day = $startOfWeek; $day <= $endOfWeek; $day->addDay()) {
            if ($day->isFuture()) {
                continue;
            }
            $totalIncome = Transaction::where('status', 'paid')
                ->whereDate('date_time', $day)->sum('total');
            $totalIncome = number_format($totalIncome, 2, '.', '');
            $totalIncome = (float) $totalIncome;

            $formattedDay = $day->format('l');

            $formattedData[] = [
                'interval' => $formattedDay,
                'Income' => $totalIncome,
            ];
        }

        return $formattedData;
    }
}
