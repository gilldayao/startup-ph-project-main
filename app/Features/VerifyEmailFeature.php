<?php

namespace App\Features;

use App\Domains\Auth\Jobs\VerifyEmailJob;
use Vivid\Foundation\Feature;

class VerifyEmailFeature extends Feature
{
    public function handle()
    {
        return $this->run(VerifyEmailJob::class);
    }
}
