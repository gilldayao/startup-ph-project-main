<?php

namespace App\Domains\Helper\Jobs;

use Illuminate\Http\Request;
use Vivid\Foundation\Job;

class IndexArchiveModelJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private string $className)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle(Request $request)
    {
        $modelClass = $this->className;

        return $modelClass::filtered($request)->onlyTrashed();
    }
}
