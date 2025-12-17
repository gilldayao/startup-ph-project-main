<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\ShowModelJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class ShowItemFeature extends Feature
{
    public function __construct(private Item $item)
    {
    }

    public function handle()
    {
        return $this->run(ShowModelJob::class, ['model' => $this->item]);
    }
}
