<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexActivityLogFeature;
use Vivid\Foundation\Http\Controller;

class ActivityLogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return $this->serve(IndexActivityLogFeature::class);
    }
}
