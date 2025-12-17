<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetDailyIncomeGraphJob extends Job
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
        $today = Carbon::today();
        $startOfDay = $today->startOfDay();
        $intervals = [
            ['start' => '06:00', 'end' => '08:00'],
            ['start' => '08:00', 'end' => '10:00'],
            ['start' => '10:00', 'end' => '12:00'],
            ['start' => '12:00', 'end' => '14:00'],
            ['start' => '14:00', 'end' => '16:00'],
            ['start' => '16:00', 'end' => '18:00'],
        ];

        $formattedData = collect($intervals)->map(function ($interval) use ($startOfDay) {
            $start = $interval['start'];
            $end = $interval['end'];

            $totalIncome = Transaction::where('status', 'paid')
                ->whereBetween('date_time', [
                    $startOfDay->copy()->setTimeFromTimeString($start),
                    $startOfDay->copy()->setTimeFromTimeString($end),
                ])->sum('total');

            $totalIncome = number_format($totalIncome, 2, '.', '');
            $totalIncome = (float) $totalIncome;

            $formattedInterval = $start.' - '.$end;

            return [
                'interval' => $formattedInterval,
                'Income' => $totalIncome,
            ];
        });

        return $formattedData->toArray();
    }
}
