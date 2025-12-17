<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\ModeOfPayment;
use App\Models\Transaction;
use Carbon\Carbon;
use Vivid\Foundation\Job;

class GetMonthlyPaymentIncomeGraphJob extends Job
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
        $startDate = Carbon::now()->startOfMonth();
        $endDate = Carbon::now()->endOfMonth();

        $paymentIncome = Transaction::where('status', 'paid')->whereBetween('date_time', [$startDate, $endDate])
            ->select('mode_of_payment_id', \DB::raw('SUM(total) as total'))
            ->groupBy('mode_of_payment_id')
            ->get();

        $formattedData = $paymentIncome->map(function ($item) {
            $modeOfPayment = ModeOfPayment::find($item->mode_of_payment_id);
            $name = $modeOfPayment ? $modeOfPayment->name : 'Unknown';
            $income = (float) number_format($item->total, 2, '.', '');

            return ['name' => $name, 'income' => $income];
        })->toArray();

        return $formattedData;
    }
}
