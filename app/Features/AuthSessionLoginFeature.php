<?php

namespace App\Features;

use App\Domains\Auth\Jobs\AuthSessionLoginJob;
use Vivid\Foundation\Feature;

class AuthSessionLoginFeature extends Feature
{
    public function handle()
    {
        return $this->run(AuthSessionLoginJob::class);
    }
}
