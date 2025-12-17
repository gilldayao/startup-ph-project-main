<?php

namespace App\Features;

use App\Domains\Auth\Jobs\EmailVerificationNotificationJob;
use Vivid\Foundation\Feature;

class EmailVerificationNotificationFeature extends Feature
{
    public function handle()
    {
        return $this->run(EmailVerificationNotificationJob::class);
    }
}
