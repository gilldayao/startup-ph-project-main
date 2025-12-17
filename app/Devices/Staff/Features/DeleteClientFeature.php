<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ArchiveRequest;
use App\Domains\Helper\Jobs\DeleteModelJob;
use App\Models\Client;
use Vivid\Foundation\Feature;

class DeleteClientFeature extends Feature
{
    public function __construct(private Client $client)
    {
    }

    public function handle(ArchiveRequest $archiveRequest)
    {
        return $this->run(DeleteModelJob::class, ['validatedData' => $archiveRequest->validated(), 'model' => $this->client]);
    }
}
