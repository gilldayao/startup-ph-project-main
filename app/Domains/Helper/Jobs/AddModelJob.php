<?php

namespace App\Domains\Helper\Jobs;

use Vivid\Foundation\Job;

class AddModelJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private string $className, private array $validatedData)
    {

    }

    /**
     * Execute the job.
     */
    public function handle()
    {
        $modelClass = $this->className;
        $model = $modelClass::create($this->validatedData);

        return response()->json($model, 201);
    }
}
