<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Category;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class GetWeeklyServiceIncomeGraphJob extends Job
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
        $categories = Category::pluck('name')->toArray();
        sort($categories);

        $formattedData = [];

        for ($day = $startOfWeek; $day <= $endOfWeek; $day->addDay()) {
            if ($day->isFuture()) {
                continue;
            }
            $incomePerCategory = Transaction::join('orders', 'transactions.id', '=', 'orders.transaction_id')
                ->join('items', 'orders.item_id', '=', 'items.id')
                ->join('categories', 'items.category_id', '=', 'categories.id')
                ->where('transactions.status', 'paid')
                ->whereDate('transactions.date_time', $day)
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

            $formattedDay = $day->format('l');

            $formattedData[] = array_merge(['interval' => $formattedDay], $incomePerCategory);
        }

        return $formattedData;
    }
}
