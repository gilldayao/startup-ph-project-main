<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ItemRequest;
use App\Domains\Helper\Jobs\AddModelJob;
use App\Domains\Helper\Jobs\SaveImageToStorageJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class CreateItemFeature extends Feature
{
    public function handle(ItemRequest $request)
    {
        $validatedData = $this->run(SaveImageToStorageJob::class, [
            'validatedData' => $request->validated(),
            'className' => Item::class,
            'storagePath' => 'items',
        ]);

        return $this->run(AddModelJob::class, ['className' => Item::class, 'validatedData' => $validatedData]);
    }
}
