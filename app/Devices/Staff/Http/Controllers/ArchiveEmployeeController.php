<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexArchiveEmployeeFeature;
use App\Devices\Staff\Features\UpdateArchiveEmployeeFeature;
use App\Models\User;
use Vivid\Foundation\Http\Controller;

class ArchiveEmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexArchiveEmployeeFeature::class);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(UpdateArchiveEmployeeFeature::class, ['user' => User::withTrashed()->findOrFail($id)]);
    }
}
