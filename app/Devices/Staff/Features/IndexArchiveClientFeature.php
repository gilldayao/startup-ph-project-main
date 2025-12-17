<?php

namespace App\Devices\Staff\Features;

use App\Domains\Client\Jobs\FormatClientJob;
use App\Domains\Helper\Jobs\IndexArchiveModelJob;
use App\Models\Client;
use Vivid\Foundation\Feature;

class IndexArchiveClientFeature extends Feature
{
    public function handle()
    {
        $clients = $this->run(IndexArchiveModelJob::class, ['className' => Client::class]);

        return $this->run(FormatClientJob::class, ['clients' => $clients]);

    }
}
