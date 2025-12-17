<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\IndexArchiveModelJob;
use App\Domains\ModeOfPayment\Jobs\FormatModeOfPaymentJob;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Feature;

class IndexArchiveModeOfPaymentFeature extends Feature
{
    public function handle()
    {
        $mop = $this->run(IndexArchiveModelJob::class, ['className' => ModeOfPayment::class]);

        return $this->run(FormatModeOfPaymentJob::class, ['mop' => $mop]);
    }
}
