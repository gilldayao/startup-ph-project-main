<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\UpdateArchiveModelJob;
use App\Models\Client;
use Vivid\Foundation\Feature;

class UpdateArchiveClientFeature extends Feature
{
    public function __construct(private Client $client)
    {
    }

    public function handle()
    {
        return $this->run(UpdateArchiveModelJob::class, [
            'model' => $this->client,
        ]);
    }
}
