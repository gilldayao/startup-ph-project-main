<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexDropdownDataFeature;
use Vivid\Foundation\Http\Controller;

class DropdownDataController extends Controller
{
    public function index()
    {
        return $this->serve(IndexDropdownDataFeature::class);
    }
}
