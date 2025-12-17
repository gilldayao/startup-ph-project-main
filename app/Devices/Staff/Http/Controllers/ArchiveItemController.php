<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexArchiveItemFeature;
use App\Devices\Staff\Features\UpdateArchiveItemFeature;
use App\Models\Item;
use Vivid\Foundation\Http\Controller;

class ArchiveItemController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexArchiveItemFeature::class);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(UpdateArchiveItemFeature::class, ['item' => Item::withTrashed()->findOrFail($id)]);
    }
}
