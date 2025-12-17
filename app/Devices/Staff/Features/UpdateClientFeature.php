<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\AddressRequest;
use App\Devices\Staff\Http\Requests\ClientRequest;
use App\Domains\Helper\Jobs\UpdateModelJob;
use App\Models\Client;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Feature;

class UpdateClientFeature extends Feature
{
    public function __construct(private Client $client)
    {
    }

    public function handle(ClientRequest $clientRequest, AddressRequest $addressRequest)
    {
        return DB::transaction(function () use ($clientRequest, $addressRequest) {
            $client = $this->run(UpdateModelJob::class, ['validatedData' => $clientRequest->validated(), 'model' => $this->client]);
            $addressData = $addressRequest->validated();
            $addressData['client_id'] = $client->getData()->id;

            $this->run(UpdateModelJob::class, ['validatedData' => $addressData, 'model' => $this->client->address]);

            return $client;
        });
    }
}
