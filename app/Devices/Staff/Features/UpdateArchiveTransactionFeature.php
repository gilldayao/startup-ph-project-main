<?php

namespace App\Devices\Staff\Features;

use App\Domains\Transactions\Jobs\UpdateArchiveTransactionJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class UpdateArchiveTransactionFeature extends Feature
{
    public function __construct(private string $id)
    {
    }

    public function handle(Request $request)
    {
        return $this->run(UpdateArchiveTransactionJob::class, [
            'id' => $this->id,
        ]);
    }
}
