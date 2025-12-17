<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\ShowModelJob;
use App\Models\Client;
use Vivid\Foundation\Feature;

class ShowClientFeature extends Feature
{
    public function __construct(private Client $client)
    {
    }

    public function handle()
    {
        return $this->run(ShowModelJob::class, ['model' => $this->client]);
    }
}
