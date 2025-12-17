<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexArchiveTransactionFeature;
use App\Devices\Staff\Features\UpdateArchiveTransactionFeature;
use Vivid\Foundation\Http\Controller;

class ArchiveTransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexArchiveTransactionFeature::class);
    }

    /**
     * Destroy the specified resource in storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(UpdateArchiveTransactionFeature::class, ['id' => $id]);
    }
}
