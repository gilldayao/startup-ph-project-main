<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\UpdateArchiveModelJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class UpdateArchiveModeOfPaymentFeature extends Feature
{
    public function __construct(private ModeOfPayment $mop)
    {
    }

    public function handle()
    {
        return $this->run(UpdateArchiveModelJob::class, [
            'model' => $this->mop,
        ]);
    }
}
