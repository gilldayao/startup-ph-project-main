<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ItemRequest;
use App\Domains\Helper\Jobs\SaveImageToStorageJob;
use App\Domains\Helper\Jobs\UpdateModelJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class UpdateItemFeature extends Feature
{
    public function __construct(private Item $item)
    {
    }

    public function handle(ItemRequest $request)
    {
        $validatedData = $this->run(SaveImageToStorageJob::class, [
            'validatedData' => $request->validated(),
            'className' => Item::class,
            'storagePath' => 'avatars',
        ]);

        return $this->run(UpdateModelJob::class, ['validatedData' => $validatedData, 'model' => $this->item]);
    }
}
