<?php

namespace App\Devices\Staff\Features;

use App\Devices\Staff\Http\Requests\UserRequest;
use App\Domains\Employees\Jobs\AddEmployeeJob;
use App\Domains\Helper\Jobs\SaveImageToStorageJob;
use App\Models\User;
use Vivid\Foundation\Feature;

class CreateEmployeeFeature extends Feature
{
    public function handle(UserRequest $request)
    {
        $validatedData = $this->run(SaveImageToStorageJob::class, [
            'validatedData' => $request->validated(),
            'className' => User::class,
            'storagePath' => 'avatars',
        ]);

        return $this->run(AddEmployeeJob::class, ['validatedData' => $validatedData]);
    }
}
