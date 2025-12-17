<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexArchiveModeOfPaymentFeature;
use App\Devices\Staff\Features\UpdateArchiveModeOfPaymentFeature;
use App\Models\ModeOfPayment;
use Vivid\Foundation\Http\Controller;

class ArchiveModeOfPaymentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexArchiveModeOfPaymentFeature::class);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(UpdateArchiveModeOfPaymentFeature::class, ['mop' => ModeOfPayment::withTrashed()->findOrFail($id)]);
    }
}
