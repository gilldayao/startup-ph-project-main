<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexEmployeeExportFeature;
use Spatie\Activitylog\Facades\CauserResolver;
use Vivid\Foundation\Http\Controller;

class EmployeeExportController extends Controller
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
        return $this->serve(IndexEmployeeExportFeature::class);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        // $this->serve();
    }

    /**
     * Store a newly created resource in storage.
     *
     * @return \Illuminate\Http\Response
     */
    public function store()
    {
        // $this->serve();
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        // $this->serve();
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        // $this->serve();
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update($id)
    {
        // $this->serve();
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        // $this->serve();
    }
}
