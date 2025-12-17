<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\UpdateEmployeePasswordFeature;
use App\Models\User;
use Vivid\Foundation\Http\Controller;

class PasswordController extends Controller
{
    /**
     * Update the specified resource in storage.
     *
     * @return \Illuminate\Http\Response
     */
    public function update(string $id)
    {
        return $this->serve(UpdateEmployeePasswordFeature::class, ['user' => User::findOrFail($id)]);

    }
}
