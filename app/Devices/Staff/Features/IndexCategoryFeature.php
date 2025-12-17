<?php

namespace App\Devices\Staff\Features;

use App\Domains\Category\Jobs\FormatCategoryJob;
use App\Domains\Helper\Jobs\IndexModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class IndexCategoryFeature extends Feature
{
    public function handle()
    {
        $categories = $this->run(IndexModelJob::class, ['className' => Category::class]);

        return $this->run(FormatCategoryJob::class, ['categories' => $categories]);
    }
}
