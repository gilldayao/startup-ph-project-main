<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\IndexArchiveModelJob;
use App\Domains\Item\Jobs\FormatItemJob;
use App\Models\Item;
use Vivid\Foundation\Feature;

class IndexArchiveItemFeature extends Feature
{
    public function handle()
    {
        $items = $this->run(IndexArchiveModelJob::class, ['className' => Item::class]);

        return $this->run(FormatItemJob::class, ['items' => $items]);
    }
}
