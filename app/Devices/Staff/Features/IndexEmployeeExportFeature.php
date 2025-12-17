<?php

namespace App\Devices\Staff\Features;

use App\Domains\Employees\Jobs\IndexEmployeeExportJob;
use App\Domains\Helper\Jobs\IndexModelJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class IndexEmployeeExportFeature extends Feature
{
    public function handle()
    {
        $users = $this->run(IndexModelJob::class, ['className' => User::class]);

        return $this->run(IndexEmployeeExportJob::class, ['users' => $users]);
    }
}
