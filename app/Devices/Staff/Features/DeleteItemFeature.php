<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ArchiveRequest;
use App\Domains\Helper\Jobs\DeactivateStatusJob;
use App\Domains\Helper\Jobs\DeleteModelJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class DeleteItemFeature extends Feature
{
    public function __construct(private Item $item)
    {
    }

    public function handle(ArchiveRequest $archiveRequest)
    {
        $this->run(DeactivateStatusJob::class, ['model' => $this->item]);

        return $this->run(DeleteModelJob::class, ['validatedData' => $archiveRequest->validated(), 'model' => $this->item]);
    }
}
