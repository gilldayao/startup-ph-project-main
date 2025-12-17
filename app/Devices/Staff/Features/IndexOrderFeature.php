<?php

namespace App\Devices\Staff\Features;

use App\Domains\Orders\Jobs\IndexOrderJob;
use App\Models\Transaction;
use Vivid\Foundation\Feature;

class IndexOrderFeature extends Feature
{
    public function __construct(private Transaction $transaction)
    {
    }

    public function handle()
    {
        return $this->run(IndexOrderJob::class, ['transaction' => $this->transaction]);
    }
}
