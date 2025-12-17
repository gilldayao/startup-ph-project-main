<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ModeOfPaymentRequest;
use App\Domains\Helper\Jobs\AddModelJob;
use App\Domains\Helper\Jobs\SaveImageToStorageJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class CreateModeOfPaymentFeature extends Feature
{
    public function handle(ModeOfPaymentRequest $request)
    {
        $validatedData = $this->run(SaveImageToStorageJob::class, [
            'validatedData' => $request->validated(),
            'className' => ModeOfPayment::class,
            'storagePath' => 'modes_of_payment',
        ]);

        return $this->run(AddModelJob::class, ['className' => ModeOfPayment::class, 'validatedData' => $validatedData]);
    }
}
