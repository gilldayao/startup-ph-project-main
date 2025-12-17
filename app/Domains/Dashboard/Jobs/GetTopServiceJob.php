<?php

namespace App\Domains\Dashboard\Jobs;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class GetTopServiceJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        // Get the start and end dates of the current month
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        // Query to get the top service within the month
        $topService = DB::table('transactions')
            ->join('orders', 'transactions.id', '=', 'orders.transaction_id')
            ->join('items', 'orders.item_id', '=', 'items.id')
            ->whereBetween('transactions.date_time', [$startOfMonth, $endOfMonth])
            ->select('items.name', DB::raw('COUNT(orders.id) as total_orders'))
            ->groupBy('items.id')
            ->orderByDesc('total_orders')
            ->first();

        return $topService;
    }
}
