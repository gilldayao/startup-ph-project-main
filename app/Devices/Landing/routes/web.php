<?php

/*
|--------------------------------------------------------------------------
| Device - Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register all of the routes for this device.
| It's a breeze. Simply tell Laravel the URIs it should respond to
| and give it the controller to call when that URI is requested.
|
*/

use Illuminate\Support\Facades\Route;

Route::group(['prefix' => 'landing'], function () {

    // The controllers live in app/Devices/Landing/Http/Controllers
    // Route::get('/', 'UserController@index');

    Route::get('/', function () {
        return view('landing::welcome');
    });
});
