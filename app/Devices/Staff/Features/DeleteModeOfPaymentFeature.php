<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ArchiveRequest;
use App\Domains\Helper\Jobs\DeleteModelJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class DeleteModeOfPaymentFeature extends Feature
{
    public function __construct(private ModeOfPayment $mop)
    {
    }

    public function handle(ArchiveRequest $archiveRequest)
    {
        return $this->run(DeleteModelJob::class, ['validatedData' => $archiveRequest->validated(), 'model' => $this->mop]);
    }
}
