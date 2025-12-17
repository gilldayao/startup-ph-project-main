<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\ArchiveRequest;
use App\Domains\Employees\Jobs\DeleteEmployeeJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class DeleteEmployeeFeature extends Feature
{
    public function __construct(private User $user)
    {
    }

    public function handle(ArchiveRequest $archiveRequest)
    {
        return $this->run(DeleteEmployeeJob::class, ['validatedData' => $archiveRequest->validated(), 'user' => $this->user]);
    }
}
