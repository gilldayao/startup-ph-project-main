<?php

namespace App\Domains\Helper\Jobs;

use Illuminate\Database\Eloquent\Model;
use Vivid\Foundation\Job;

class DeleteModelJob extends Job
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
     *
     * @return void
     */
    public function handle()
    {
        $this->model->update($this->validatedData);

        $this->model->delete();

        return response()->json($this->model, 200);
    }
}
