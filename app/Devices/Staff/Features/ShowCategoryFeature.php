<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\ShowModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class ShowCategoryFeature extends Feature
{
    public function __construct(private Category $category)
    {
    }

    public function handle()
    {
        return $this->run(ShowModelJob::class, ['model' => $this->category]);
    }
}
