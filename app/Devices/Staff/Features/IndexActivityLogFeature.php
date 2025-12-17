<?php

namespace App\Devices\Staff\Features;

use App\Domains\ActivityLog\Jobs\CastImagesJob;
use App\Domains\ActivityLog\Jobs\IndexActivityLogJob;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class IndexActivityLogFeature extends Feature
{
    public function handle(Request $request)
    {
        $activities = $this->run(IndexActivityLogJob::class);
        $activitiesWithImageCast = $this->run(CastImagesJob::class, ['activities' => $activities]);

        return response()->json($activities);
    }
}
