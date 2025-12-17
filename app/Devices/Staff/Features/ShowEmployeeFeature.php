<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\ShowModelJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class ShowEmployeeFeature extends Feature
{
    public function __construct(private User $user)
    {
    }

    public function handle()
    {
        return $this->run(ShowModelJob::class, ['model' => $this->user]);
    }
}
