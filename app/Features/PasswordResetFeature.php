<?php

namespace App\Features;

use App\Domains\Auth\Jobs\PasswordResetJob;
use Vivid\Foundation\Feature;

class PasswordResetFeature extends Feature
{
    public function handle()
    {
        return $this->run(PasswordResetJob::class);
    }
}
