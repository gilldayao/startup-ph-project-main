<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\UpdateUserRequest;
use App\Domains\Helper\Jobs\SaveImageToStorageJob;
use App\Domains\Helper\Jobs\UpdateModelJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class UpdateEmployeeFeature extends Feature
{
    public function __construct(private User $user)
    {
    }

    public function handle(UpdateUserRequest $request)
    {
        $validatedData = $this->run(SaveImageToStorageJob::class, [
            'validatedData' => $request->validated(),
            'className' => User::class,
            'storagePath' => 'avatars',
        ]);

        return $this->run(UpdateModelJob::class, ['validatedData' => $validatedData, 'model' => $this->user]);
    }
}
