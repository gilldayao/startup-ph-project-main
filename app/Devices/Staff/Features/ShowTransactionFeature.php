<?php

namespace App\Devices\Staff\Features;

use App\Domains\Transactions\Jobs\ShowTransactionJob;
use App\Models\Transaction;
use Vivid\Foundation\Feature;

class ShowTransactionFeature extends Feature
{
    public function __construct(private Transaction $transaction)
    {
    }

    public function handle()
    {
        return $this->run(ShowTransactionJob::class, ['transaction' => $this->transaction]);
    }
}
