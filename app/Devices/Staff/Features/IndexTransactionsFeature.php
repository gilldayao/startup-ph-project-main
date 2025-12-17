<?php

namespace App\Devices\Staff\Features;

use App\Domains\Transactions\Jobs\FormatTransactionsJob;
use App\Domains\Transactions\Jobs\IndexTransactionsJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class IndexTransactionsFeature extends Feature
{
    public function handle(Request $request)
    {
        $transactions = $this->run(IndexTransactionsJob::class);

        return $this->run(FormatTransactionsJob::class, ['transactions' => $transactions]);
    }
}
