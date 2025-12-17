<?php

namespace App\Devices\Staff\Features;

use App\Domains\Transactions\Jobs\CreateNewTransactionJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class CreateNewTransactionFeature extends Feature
{
    public function handle(Request $request)
    {
        return $this->run(CreateNewTransactionJob::class);
    }
}
