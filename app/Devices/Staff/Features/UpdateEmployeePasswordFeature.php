<?php

namespace App\Devices\Staff\Features;

use App\Domains\Employees\Jobs\UpdateEmployeePasswordJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class UpdateEmployeePasswordFeature extends Feature
{
    public function __construct(private User $user)
    {
    }

    public function handle()
    {
        return $this->run(UpdateEmployeePasswordJob::class, ['user' => $this->user]);
    }
}
