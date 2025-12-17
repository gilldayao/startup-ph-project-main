<?php

namespace App\Features;

use App\Domains\Auth\Jobs\PasswordResetLinkJob;
use Vivid\Foundation\Feature;

class PasswordResetLinkFeature extends Feature
{
    public function handle()
    {
        return $this->run(PasswordResetLinkJob::class);
    }
}
