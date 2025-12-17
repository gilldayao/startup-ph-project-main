<?php

namespace App\Devices\Staff\Features;

use App\Domains\Employees\Jobs\FormatEmployeeJob;
use App\Domains\Helper\Jobs\IndexArchiveModelJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class IndexArchiveEmployeeFeature extends Feature
{
    public function handle()
    {
        $users = $this->run(IndexArchiveModelJob::class, ['className' => User::class]);

        return $this->run(FormatEmployeeJob::class, ['users' => $users]);
    }
}
