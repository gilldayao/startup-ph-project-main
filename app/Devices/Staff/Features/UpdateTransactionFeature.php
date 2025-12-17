<?php

namespace App\Devices\Staff\Features;

use App\Domains\Transactions\Jobs\UpdateTransactionJob;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class UpdateTransactionFeature extends Feature
{
    public function __construct(private Transaction $transaction)
    {
    }

    public function handle(Request $request)
    {
        return $this->run(UpdateTransactionJob::class, ['transaction' => $this->transaction]);
    }
}
