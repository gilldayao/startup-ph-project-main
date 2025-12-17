<?php

namespace App\Devices\Staff\Features;

use App\Domains\Client\Jobs\FormatClientJob;
use App\Domains\Helper\Jobs\IndexModelJob;
use App\Models\Client;
use Vivid\Foundation\Feature;

class IndexClientFeature extends Feature
{
    public function handle()
    {
        $clients = $this->run(IndexModelJob::class, ['className' => Client::class]);

        return $this->run(FormatClientJob::class, ['clients' => $clients]);
    }
}
