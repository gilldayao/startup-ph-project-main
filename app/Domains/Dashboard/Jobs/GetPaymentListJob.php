<?php

namespace App\Domains\Dashboard\Jobs;

use App\Models\ModeOfPayment;
use Vivid\Foundation\Job;

class GetPaymentListJob extends Job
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
        return ModeOfPayment::withCount('transactions')
            ->orderBy('name')
            ->get(['name', 'transactions_count'])
            ->toArray();
    }
}
