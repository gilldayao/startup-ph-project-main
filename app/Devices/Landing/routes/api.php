<?php

/*
|--------------------------------------------------------------------------
| Device - API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register all of the routes for this device.
| It's a breeze. Simply tell Laravel the URIs it should respond to
| and give it the controller to call when that URI is requested.
|
*/

use App\Devices\Landing\Http\Controllers\ReceiptController;
use App\Devices\Landing\Http\Controllers\ServiceListController;
use Illuminate\Support\Facades\Route;

// Prefix: /api/landing
Route::group(['prefix' => 'landing', 'middleware' => 'doNotCacheResponse'], function () {
    Route::get('service', [ServiceListController::class, 'index'])->name('service.index');
    Route::get('receipt/{transaction}', [ReceiptController::class, 'show'])->name('receipt.show');
});
