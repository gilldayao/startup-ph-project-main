<?php

namespace App\Features;

use App\Domains\Auth\Jobs\PasswordUpdateJob;
use Vivid\Foundation\Feature;

class PasswordUpdateFeature extends Feature
{
    public function handle()
    {
        return $this->run(PasswordUpdateJob::class);
    }
}
