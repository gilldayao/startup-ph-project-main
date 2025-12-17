<?php

namespace App\Domains\ModeOfPayment\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class FormatModeOfPaymentJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Builder $mop)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $formatted = $this->mop
            ->withCount('transactions')
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(function ($mop) {
                $mop->number_of_transactions = $mop->transactions_count;

                return $mop;
            });

        return response()->json($formatted, 200);

    }
}
