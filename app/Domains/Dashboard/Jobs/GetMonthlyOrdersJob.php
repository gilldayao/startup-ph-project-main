<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\Order;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetMonthlyOrdersJob extends Job
{
    /**
     * Execute the job.
     */
    public function handle()
    {
        // Get the start and end dates of the current month
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        // Query to get the count of monthly orders
        $monthlyOrderCount = Order::join('transactions', 'orders.transaction_id', '=', 'transactions.id')
            ->whereBetween('transactions.date_time', [$startOfMonth, $endOfMonth])
            ->count('orders.id');

        return $monthlyOrderCount;
    }
}
