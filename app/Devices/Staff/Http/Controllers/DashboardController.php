<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexDashboardFeature;
use Vivid\Foundation\Http\Controller;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return $this->serve(IndexDashboardFeature::class);
    }
}
