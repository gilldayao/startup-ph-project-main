<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\IndexModelJob;
use App\Domains\Item\Jobs\IndexitemsExportJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class IndexItemsExportFeature extends Feature
{
    public function handle()
    {
        $items = $this->run(IndexModelJob::class, ['className' => Item::class]);

        return $this->run(IndexitemsExportJob::class, ['items' => $items]);
    }
}
