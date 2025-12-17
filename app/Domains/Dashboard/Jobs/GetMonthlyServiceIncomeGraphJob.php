<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Category;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class GetMonthlyServiceIncomeGraphJob extends Job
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
        $categories = Category::pluck('name')->toArray();
        sort($categories);

        $formattedData = [];

        // Loop through each day of the month
        for ($i = 0; $i < 5; $i++) {
            $startOfWeek = $today->copy()->subWeeks($i)->startOfWeek();
            $endOfWeek = $today->copy()->subWeeks($i)->endOfWeek();

            $incomePerCategory = Transaction::join('orders', 'transactions.id', '=', 'orders.transaction_id')
                ->join('items', 'orders.item_id', '=', 'items.id')
                ->join('categories', 'items.category_id', '=', 'categories.id')
                ->where('transactions.status', 'paid')
                ->whereBetween('date_time', [$startOfWeek, $endOfWeek])
                ->select('categories.name', DB::raw('SUM(orders.payment * orders.item_count) as total'))
                ->groupBy('categories.name')
                ->get()
                ->pluck('total', 'name')
                ->toArray();

            $incomePerCategory = array_merge(array_fill_keys($categories, 0), $incomePerCategory);
            ksort($incomePerCategory);

            // Format total income to float with 2 decimal points
            $incomePerCategory = array_map(function ($value) {
                return (float) number_format($value, 2, '.', '');
            }, $incomePerCategory);

            // Format interval as Month Year
            $formattedInterval = $startOfWeek->format('F j').' - '.$endOfWeek->format('F j');

            $formattedData[] = array_merge(['interval' => $formattedInterval], $incomePerCategory);
        }
        $formattedData = array_reverse($formattedData);

        return $formattedData;
    }
}
