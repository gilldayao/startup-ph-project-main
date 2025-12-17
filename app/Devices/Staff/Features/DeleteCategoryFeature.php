<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ArchiveRequest;
use App\Domains\Helper\Jobs\DeleteModelJob;
use App\Models\Category;
use Vivid\Foundation\Feature;

class DeleteCategoryFeature extends Feature
{
    public function __construct(private Category $category)
    {
    }

    public function handle(ArchiveRequest $archiveRequest)
    {
        return $this->run(DeleteModelJob::class, ['validatedData' => $archiveRequest->validated(), 'model' => $this->category]);
    }
}
