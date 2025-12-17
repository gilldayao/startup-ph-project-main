<?php

namespace App\Devices\Landing\Http\Controllers;

use App\Devices\Landing\Features\ShowReceiptFeature;
use App\Models\Transaction;
use Vivid\Foundation\Http\Controller;

class ReceiptController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function show(Transaction $transaction)
    {
        return $this->serve(ShowReceiptFeature::class, ['transaction' => $transaction]);
    }
}
