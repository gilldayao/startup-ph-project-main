<?php

namespace App\Features;

use App\Domains\Auth\Jobs\AuthSessionLogoutJob;
use Vivid\Foundation\Feature;

class AuthSessionLogoutFeature extends Feature
{
    public function handle()
    {
        return $this->run(AuthSessionLogoutJob::class);
    }
}
