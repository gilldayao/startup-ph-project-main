<?php

namespace App\Devices\Staff\Features;

use App\Domains\Dashboard\Jobs\GetClientFollowUpsJob;
use App\Domains\Dashboard\Jobs\GetDailyIncomeJob;
use App\Domains\Dashboard\Jobs\GetDailyTransactionsJob;
use App\Domains\Dashboard\Jobs\GetLatePaymentsJob;
use App\Domains\Dashboard\Jobs\GetMonthlyIncomeJob;
use App\Domains\Dashboard\Jobs\GetMonthlyOrdersJob;
use App\Domains\Dashboard\Jobs\GetMonthlyTransactionsJob;
use App\Domains\Dashboard\Jobs\GetTopServiceJob;
use App\Domains\Dashboard\Jobs\GetTotalClientsJob;
use App\Domains\Dashboard\Jobs\GetUpcomingTransactionsJob;
use App\Domains\Dashboard\Jobs\GetWeeklyIncomeJob;
use App\Domains\Dashboard\Jobs\GetWeeklyTransactionsJob;
use Vivid\Foundation\Feature;

class IndexDashboardFeature extends Feature
{
    public function handle()
    {
        $dailyTransactions = $this->run(GetDailyTransactionsJob::class);
        $weeklyTransactions = $this->run(GetWeeklyTransactionsJob::class);
        $monthlyTransactions = $this->run(GetMonthlyTransactionsJob::class);
        $topService = $this->run(GetTopServiceJob::class);
        $totalClients = $this->run(GetTotalClientsJob::class);
        $monthlyOrders = $this->run(GetMonthlyOrdersJob::class);
        $dailyIncome = number_format($this->run(GetDailyIncomeJob::class), 2);
        $weeklyIncome = number_format($this->run(GetWeeklyIncomeJob::class), 2);
        $monthlyIncome = number_format($this->run(GetMonthlyIncomeJob::class), 2);
        $upcoming_transactions = $this->run(GetUpcomingTransactionsJob::class);
        $late_payments = $this->run(GetLatePaymentsJob::class);
        $client_followups = $this->run(GetClientFollowUpsJob::class);

        $data = [
            'daily_transactions' => $dailyTransactions,
            'weekly_transactions' => $weeklyTransactions,
            'monthly_transactions' => $monthlyTransactions,
            'top_service' => $topService->name ?? '',
            'total_clients' => $totalClients,
            'monthly_orders' => $monthlyOrders,
            'daily_income' => $dailyIncome,
            'weekly_income' => $weeklyIncome,
            'monthly_income' => $monthlyIncome,
            'upcoming_transactions' => $upcoming_transactions,
            'late_payments' => $late_payments,
            'client_followups' => $client_followups,
        ];

        return response()->json($data, 200);
    }
}
