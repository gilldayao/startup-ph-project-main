<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\CreateClientFeature;
use App\Devices\Staff\Features\DeleteClientFeature;
use App\Devices\Staff\Features\IndexClientFeature;
use App\Devices\Staff\Features\ShowClientFeature;
use App\Devices\Staff\Features\UpdateClientFeature;
use App\Models\Client;
use Spatie\Activitylog\Facades\CauserResolver;
use Vivid\Foundation\Http\Controller;

class ClientController extends Controller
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
        return $this->serve(IndexClientFeature::class);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @return \Illuminate\Http\Response
     */
    public function store()
    {
        return $this->serve(CreateClientFeature::class);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(string $id)
    {
        return $this->serve(ShowClientFeature::class, ['client' => Client::findOrFail($id)]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(string $id)
    {
        return $this->serve(UpdateClientFeature::class, ['client' => Client::findOrFail($id)]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(DeleteClientFeature::class, ['client' => Client::findOrFail($id)]);
    }
}
