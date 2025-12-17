<?php

namespace App\Devices\Staff\Features;

use App\Domains\Employees\Jobs\FormatEmployeeJob;
use App\Domains\Helper\Jobs\IndexModelJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class IndexEmployeeFeature extends Feature
{
    public function handle()
    {
        $users = $this->run(IndexModelJob::class, ['className' => User::class]);

        return $this->run(FormatEmployeeJob::class, ['users' => $users]);
    }
}
