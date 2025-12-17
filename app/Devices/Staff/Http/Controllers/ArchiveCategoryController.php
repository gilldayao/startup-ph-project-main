<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexArchiveCategoryFeature;
use App\Devices\Staff\Features\UpdateArchiveCategoryFeature;
use App\Models\Category;
use Vivid\Foundation\Http\Controller;

class ArchiveCategoryController extends Controller
{
    /**    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexArchiveCategoryFeature::class);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(string $id)
    {
        return $this->serve(UpdateArchiveCategoryFeature::class, ['category' => Category::withTrashed()->findOrFail($id)]);
    }
}
