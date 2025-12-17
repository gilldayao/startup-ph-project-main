<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\IndexModelJob;
use App\Domains\Transactions\Jobs\IndexTransactionsExportJob;
use App\Models\Transaction;
use Vivid\Foundation\Feature;

class IndexTransactionsExportFeature extends Feature
{
    public function handle()
    {
        $transaction = $this->run(IndexModelJob::class, ['className' => Transaction::class]);

        return $this->run(IndexTransactionsExportJob::class, ['transaction' => $transaction]);
    }
}
