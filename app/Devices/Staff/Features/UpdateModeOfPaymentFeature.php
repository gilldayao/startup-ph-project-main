<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ModeOfPaymentRequest;
use App\Domains\Helper\Jobs\SaveImageToStorageJob;
use App\Domains\Helper\Jobs\UpdateModelJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class UpdateModeOfPaymentFeature extends Feature
{
    public function __construct(private ModeOfPayment $mop)
    {
    }

    public function handle(ModeOfPaymentRequest $request)
    {
        $validatedData = $this->run(SaveImageToStorageJob::class, [
            'validatedData' => $request->validated(),
            'className' => ModeOfPayment::class,
            'storagePath' => 'modes_of_payment',
        ]);

        return $this->run(UpdateModelJob::class, ['validatedData' => $validatedData, 'model' => $this->mop]);
    }
}
