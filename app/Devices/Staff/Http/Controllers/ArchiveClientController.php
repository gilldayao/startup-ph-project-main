<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexArchiveClientFeature;
use App\Devices\Staff\Features\UpdateArchiveClientFeature;
use App\Models\Client;
use Vivid\Foundation\Http\Controller;

class ArchiveClientController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexArchiveClientFeature::class);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(UpdateArchiveClientFeature::class, ['client' => Client::withTrashed()->findOrFail($id)]);
    }
}
