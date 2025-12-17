<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\CreateModeOfPaymentFeature;
use App\Devices\Staff\Features\DeleteModeOfPaymentFeature;
use App\Devices\Staff\Features\IndexModeOfPaymentFeature;
use App\Devices\Staff\Features\ShowModeOfPaymentFeature;
use App\Devices\Staff\Features\UpdateModeOfPaymentFeature;
use App\Models\ModeOfPayment;
use Spatie\Activitylog\Facades\CauserResolver;
use Vivid\Foundation\Http\Controller;

class ModeOfPaymentController extends Controller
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
        return $this->serve(IndexModeOfPaymentFeature::class);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @return \Illuminate\Http\Response
     */
    public function store()
    {
        return $this->serve(CreateModeOfPaymentFeature::class);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(string $id)
    {
        return $this->serve(ShowModeOfPaymentFeature::class, ['mop' => ModeOfPayment::findOrFail($id)]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update($id)
    {
        return $this->serve(UpdateModeOfPaymentFeature::class, ['mop' => ModeOfPayment::findOrFail($id)]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(DeleteModeOfPaymentFeature::class, ['mop' => ModeOfPayment::findOrFail($id)]);
    }
}
