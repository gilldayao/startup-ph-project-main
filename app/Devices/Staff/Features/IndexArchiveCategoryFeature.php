<?php

namespace App\Devices\Staff\Features;

use App\Domains\Category\Jobs\FormatCategoryJob;
use App\Domains\Helper\Jobs\IndexArchiveModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class IndexArchiveCategoryFeature extends Feature
{
    public function handle()
    {
        $categories = $this->run(IndexArchiveModelJob::class, ['className' => Category::class]);

        return $this->run(FormatCategoryJob::class, ['categories' => $categories]);
    }
}
