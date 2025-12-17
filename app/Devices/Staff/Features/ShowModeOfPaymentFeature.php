<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\ShowModelJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class ShowModeOfPaymentFeature extends Feature
{
    public function __construct(private ModeOfPayment $mop)
    {
    }

    public function handle()
    {
        return $this->run(ShowModelJob::class, ['model' => $this->mop]);
    }
}
