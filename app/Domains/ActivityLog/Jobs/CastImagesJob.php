<?php

namespace App\Domains\ActivityLog\Jobs;

use Vivid\Foundation\Job;

class CastImagesJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct($activities)
    {
        $this->activities = $activities;
    }

    /**
     * Execute the job.
     *
     * @return \Illuminate\Support\Collection
     */
    public function handle()
    {
        $activities = $this->activities;

        $activities->transform(function ($activity) {
            $activity->image = (new \App\Casts\Image)->get($activity, 'image', $activity->image, []);

            return $activity;
        });

        return $activities;
    }
}
