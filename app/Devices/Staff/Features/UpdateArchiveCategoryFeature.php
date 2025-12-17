<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\UpdateArchiveModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class UpdateArchiveCategoryFeature extends Feature
{
    public function __construct(private Category $category)
    {
    }

    public function handle()
    {
        return $this->run(UpdateArchiveModelJob::class, [
            'model' => $this->category,
        ]);
    }
}
