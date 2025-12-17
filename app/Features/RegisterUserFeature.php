<?php

namespace App\Features;

use App\Domains\Auth\Jobs\RegisterUserJob;
use Vivid\Foundation\Feature;

class RegisterUserFeature extends Feature
{
    public function handle()
    {
        return $this->run(RegisterUserJob::class);
    }
}
