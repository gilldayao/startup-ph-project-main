<?php

namespace App\Devices\Staff\Features;

use App\Domains\Transactions\Jobs\IndexArchiveTransactionJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class IndexArchiveTransactionFeature extends Feature
{
    public function handle(Request $request)
    {
        return $this->run(IndexArchiveTransactionJob::class);
    }
}
