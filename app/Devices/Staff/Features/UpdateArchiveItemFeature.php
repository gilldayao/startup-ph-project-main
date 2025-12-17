<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\UpdateArchiveModelJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class UpdateArchiveItemFeature extends Feature
{
    public function __construct(private Item $item)
    {
    }

    public function handle()
    {
        return $this->run(UpdateArchiveModelJob::class, [
            'model' => $this->item,
        ]);
    }
}
