<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\UpdateArchiveModelJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class UpdateArchiveEmployeeFeature extends Feature
{
    public function __construct(private User $user)
    {
    }

    public function handle()
    {
        return $this->run(UpdateArchiveModelJob::class, [
            'model' => $this->user,
        ]);
    }
}
