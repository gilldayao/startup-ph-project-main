<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\CreateEmployeeFeature;
use App\Devices\Staff\Features\DeleteEmployeeFeature;
use App\Devices\Staff\Features\IndexEmployeeFeature;
use App\Devices\Staff\Features\ShowEmployeeFeature;
use App\Devices\Staff\Features\UpdateEmployeeFeature;
use App\Models\User;
use Spatie\Activitylog\Facades\CauserResolver;
use Vivid\Foundation\Http\Controller;

class EmployeeController extends Controller
{
    /**
     * The authenticated user who is considered as the "causer" for activity logging.
     *
     * @var \Illuminate\Contracts\Auth\Authenticatable|null
     */
    protected $causer;

    /**
     * Create a new EmployeeController instance.
     *
     * This constructor sets the authenticated user as the "causer" for activity logging
     * using Spatie\Activitylog\Facades\CauserResolver.
     */
    public function __construct()
    {
        $this->causer = auth()->user();
        CauserResolver::setCauser($this->causer);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexEmployeeFeature::class);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @return \Illuminate\Http\Response
     */
    public function store()
    {
        return $this->serve(CreateEmployeeFeature::class);
    }

    /**
     * Display the specified resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function show(string $id)
    {
        return $this->serve(ShowEmployeeFeature::class, ['user' => User::findOrFail($id)]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @return \Illuminate\Http\Response
     */
    public function update(string $id)
    {
        return $this->serve(UpdateEmployeeFeature::class, ['user' => User::findOrFail($id)]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(DeleteEmployeeFeature::class, ['user' => User::findOrFail($id)]);
    }
}
