<?php

namespace App\Devices\Staff\Features;

use App\Domains\Dashboard\Jobs\GetDailyIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetDailyPaymentIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetDailyServiceIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetMonthlyIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetMonthlyPaymentIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetMonthlyServiceIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetPaymentListJob;
use App\Domains\Dashboard\Jobs\GetRecentTransactionListJob;
use App\Domains\Dashboard\Jobs\GetServiceCategoryListJob;
use App\Domains\Dashboard\Jobs\GetWeeklyIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetWeeklyPaymentIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetWeeklyServiceIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetYearlyIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetYearlyPaymentIncomeGraphJob;
use App\Domains\Dashboard\Jobs\GetYearlyServiceIncomeGraphJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class IndexDashboardGraphFeature extends Feature
{
    public function handle(Request $request)
    {
        $result = [];

        switch ($request->input('income')) {
            case 'Daily':
                $result['income'] = $this->run(GetDailyIncomeGraphJob::class);
                break;
            case 'Weekly':
                $result['income'] = $this->run(GetWeeklyIncomeGraphJob::class);
                break;
            case 'Monthly':
                $result['income'] = $this->run(GetMonthlyIncomeGraphJob::class);
                break;
            case 'Yearly':
                $result['income'] = $this->run(GetYearlyIncomeGraphJob::class);
                break;
            default:
                $result['income'] = $this->run(GetDailyIncomeGraphJob::class);
        }

        switch ($request->input('income_service')) {
            case 'Daily':
                $result['income_service'] = $this->run(GetDailyServiceIncomeGraphJob::class);
                break;
            case 'Weekly':
                $result['income_service'] = $this->run(GetWeeklyServiceIncomeGraphJob::class);
                break;
            case 'Monthly':
                $result['income_service'] = $this->run(GetMonthlyServiceIncomeGraphJob::class);
                break;
            case 'Yearly':
                $result['income_service'] = $this->run(GetYearlyServiceIncomeGraphJob::class);
                break;
            default:
                $result['income_service'] = $this->run(GetDailyServiceIncomeGraphJob::class);
        }

        switch ($request->input('income_mop')) {
            case 'Today':
                $result['income_mop'] = $this->run(GetDailyPaymentIncomeGraphJob::class);
                break;
            case 'This Week':
                $result['income_mop'] = $this->run(GetWeeklyPaymentIncomeGraphJob::class);
                break;
            case 'This Month':
                $result['income_mop'] = $this->run(GetMonthlyPaymentIncomeGraphJob::class);
                break;
            case 'This Year':
                $result['income_mop'] = $this->run(GetYearlyPaymentIncomeGraphJob::class);
                break;
            default:
                $result['income_mop'] = $this->run(GetDailyPaymentIncomeGraphJob::class);
        }

        $result['recent_transactions'] = $this->run(GetRecentTransactionListJob::class);
        $result['service_list'] = $this->run(GetServiceCategoryListJob::class);
        $result['mop_list'] = $this->run(GetPaymentListJob::class);

        return $result;
    }
}
