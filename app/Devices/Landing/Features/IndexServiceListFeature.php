<?php

namespace App\Devices\Landing\Features;

use App\Domains\Landing\Jobs\IndexServiceListJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class IndexServiceListFeature extends Feature
{
    public function handle(Request $request)
    {
        return $this->run(IndexServiceListJob::class);
    }
}
