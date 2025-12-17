<?php

namespace App\Domains\Helper\Jobs;

use Illuminate\Http\Request;
use Vivid\Foundation\Job;

class PluckModelJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(
        private string $className,
        private array $columns
    ) {
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle(Request $request)
    {
        $modelClass = $this->className;

        return $modelClass::all()->select(...$this->columns)->toArray();
    }
}
