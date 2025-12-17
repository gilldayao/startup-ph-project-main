<?php

namespace App\Devices\Staff\Features;

use App\Domains\Client\Jobs\IndexClientExportJob;
use App\Domains\Helper\Jobs\IndexModelJob;
use App\Models\Client;
use Vivid\Foundation\Feature;

class IndexClientExportFeature extends Feature
{
    public function handle()
    {
        $clients = $this->run(IndexModelJob::class, ['className' => Client::class]);

        return $this->run(IndexClientExportJob::class, ['clients' => $clients]);
    }
}
