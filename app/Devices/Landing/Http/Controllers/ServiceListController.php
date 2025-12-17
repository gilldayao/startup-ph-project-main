<?php

namespace App\Devices\Landing\Http\Controllers;

use App\Devices\Landing\Features\IndexServiceListFeature;
use Vivid\Foundation\Http\Controller;

class ServiceListController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexServiceListFeature::class);
    }
}
