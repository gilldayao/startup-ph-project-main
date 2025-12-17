<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\IndexOrderFeature;
use App\Models\Client;
use App\Models\Transaction;
use Vivid\Foundation\Http\Controller;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function clientIndex()
    {
        return Client::all();
    }

    //TODO: REMOVE THIS AFTER CLIENTS ARE DONE
    /**
     * Display a listing of the resource.
     */
    public function show(string $id)
    {
        return $this->serve(IndexOrderFeature::class, ['transaction' => Transaction::findOrFail($id)]);
    }
}
