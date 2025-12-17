<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Category;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class GetServiceCategoryListJob extends Job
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
        return Category::withCount('items')
            ->leftJoin('items', 'categories.id', '=', 'items.category_id')
            ->leftJoin('orders', 'items.id', '=', 'orders.item_id')
            ->leftJoin('transactions', 'orders.transaction_id', '=', 'transactions.id')
            ->select('categories.name', DB::raw('COUNT(transactions.id) as transaction_count'), DB::raw('SUM(orders.payment) as total'))
            ->groupBy('categories.id')
            ->orderBy('categories.name')
            ->get()
            ->map(function ($category) {
                return [
                    'name' => $category->name,
                    'transaction_count' => $category->transaction_count,
                    'total' => number_format($category->total, 2),
                ];
            })
            ->toArray();
    }
}
