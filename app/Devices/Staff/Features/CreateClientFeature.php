<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\AddressRequest;
use App\Devices\Staff\Http\Requests\ClientRequest;
use App\Domains\Helper\Jobs\AddModelJob;
use App\Models\Address;
use App\Models\Client;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Feature;

class CreateClientFeature extends Feature
{
    public function handle(ClientRequest $clientRequest, AddressRequest $addressRequest)
    {
        return DB::transaction(function () use ($clientRequest, $addressRequest) {
            $client = $this->run(AddModelJob::class, ['className' => Client::class, 'validatedData' => $clientRequest->validated()]);
            $addressData = $addressRequest->validated();
            $addressData['client_id'] = $client->getData()->id;

            $this->run(AddModelJob::class, ['className' => Address::class, 'validatedData' => $addressData]);

            return $client;
        });
    }
}
