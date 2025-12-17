<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Category;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class GetDailyServiceIncomeGraphJob extends Job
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

        $categories = Category::pluck('name')->toArray();
        sort($categories);

        $formattedData = collect($intervals)->map(function ($interval) use ($startOfDay, $categories) {
            $start = $interval['start'];
            $end = $interval['end'];

            $incomePerCategory = Transaction::join('orders', 'transactions.id', '=', 'orders.transaction_id')
                ->join('items', 'orders.item_id', '=', 'items.id')
                ->join('categories', 'items.category_id', '=', 'categories.id')
                ->where('transactions.status', 'paid')
                ->whereBetween('transactions.date_time', [
                    $startOfDay->copy()->setTimeFromTimeString($start),
                    $startOfDay->copy()->setTimeFromTimeString($end),
                ])
                ->select('categories.name', DB::raw('SUM(orders.payment * orders.item_count) as total'))
                ->groupBy('categories.name')
                ->get()
                ->pluck('total', 'name')
                ->toArray();

            $incomePerCategory = array_merge(array_fill_keys($categories, 0), $incomePerCategory);
            ksort($incomePerCategory);

            $incomePerCategory = array_map(function ($value) {
                return (float) number_format($value, 2, '.', '');
            }, $incomePerCategory);

            $formattedInterval = $start.' - '.$end;

            return array_merge(['interval' => $formattedInterval], $incomePerCategory);
        });

        return $formattedData;
    }
}
