<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ArchiveRequest;
use App\Domains\Transactions\Jobs\DeleteTransactionJob;
use App\Models\Transaction;
use Illuminate\Http\JsonResponse;
use Vivid\Foundation\Feature;

class DeleteTransactionFeature extends Feature
{
    public function __construct(private Transaction $transaction)
    {
    }

    public function handle(ArchiveRequest $archiveRequest): JsonResponse
    {
        $result = $this->run(DeleteTransactionJob::class, ['validatedData' => $archiveRequest->validated(), 'transaction' => $this->transaction]);

        if (isset($result['error'])) {
            return response()->json($result, 500);
        }

        return response()->json($result, 200);
    }
}
