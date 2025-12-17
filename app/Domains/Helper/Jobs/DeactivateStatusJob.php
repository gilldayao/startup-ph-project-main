<?php

namespace App\Domains\Helper\Jobs;

use Illuminate\Database\Eloquent\Model;
use Vivid\Foundation\Job;

class DeactivateStatusJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Model $model)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $this->model->update(['status' => 'inactive']);
    }
}
