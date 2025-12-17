<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\CategoryRequest;
use App\Domains\Helper\Jobs\AddModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class CreateCategoryFeature extends Feature
{
    public function handle(CategoryRequest $request)
    {
        return $this->run(AddModelJob::class, ['className' => Category::class, 'validatedData' => $request->validated()]);
    }
}
