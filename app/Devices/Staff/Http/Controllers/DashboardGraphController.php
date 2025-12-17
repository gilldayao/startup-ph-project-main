<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexDashboardGraphFeature;
use Vivid\Foundation\Http\Controller;

class DashboardGraphController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexDashboardGraphFeature::class);
    }
}
