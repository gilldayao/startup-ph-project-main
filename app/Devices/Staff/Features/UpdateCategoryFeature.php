<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\CategoryRequest;
use App\Domains\Helper\Jobs\UpdateModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class UpdateCategoryFeature extends Feature
{
    public function __construct(private Category $category)
    {
    }

    public function handle(CategoryRequest $request)
    {
        return $this->run(UpdateModelJob::class, ['validatedData' => $request->validated(), 'model' => $this->category]);
    }
}
