<?php

namespace App\Domains\Helper\Jobs;

use Illuminate\Database\Eloquent\Model;
use Vivid\Foundation\Job;

class UpdateModelJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private array $validatedData, private Model $model)
    {

    }

    /**
     * Execute the job.
     */
    public function handle()
    {
        $this->model->update($this->validatedData);

        return response()->json($this->model, 200);
    }
}
