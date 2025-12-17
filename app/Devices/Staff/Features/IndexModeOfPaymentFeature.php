<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\IndexModelJob;
use App\Domains\ModeOfPayment\Jobs\FormatModeOfPaymentJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class IndexModeOfPaymentFeature extends Feature
{
    public function handle()
    {
        $mop = $this->run(IndexModelJob::class, ['className' => ModeOfPayment::class]);

        return $this->run(FormatModeOfPaymentJob::class, ['mop' => $mop]);

    }
}
