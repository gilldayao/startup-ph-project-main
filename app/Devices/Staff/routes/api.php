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

use App\Devices\Staff\Http\Controllers\ActivityLogController;
use App\Devices\Staff\Http\Controllers\ArchiveCategoryController;
use App\Devices\Staff\Http\Controllers\ArchiveClientController;
use App\Devices\Staff\Http\Controllers\ArchiveEmployeeController;
use App\Devices\Staff\Http\Controllers\ArchiveItemController;
use App\Devices\Staff\Http\Controllers\ArchiveModeOfPaymentController;
use App\Devices\Staff\Http\Controllers\ArchiveTransactionController;
use App\Devices\Staff\Http\Controllers\CategoryController;
use App\Devices\Staff\Http\Controllers\ClientController;
use App\Devices\Staff\Http\Controllers\ClientExportController;
use App\Devices\Staff\Http\Controllers\DashboardController;
use App\Devices\Staff\Http\Controllers\DashboardGraphController;
use App\Devices\Staff\Http\Controllers\DropdownDataController;
use App\Devices\Staff\Http\Controllers\EmployeeController;
use App\Devices\Staff\Http\Controllers\EmployeeExportController;
use App\Devices\Staff\Http\Controllers\ItemController;
use App\Devices\Staff\Http\Controllers\ItemsExportController;
use App\Devices\Staff\Http\Controllers\ModeOfPaymentController;
use App\Devices\Staff\Http\Controllers\OrderController;
use App\Devices\Staff\Http\Controllers\PasswordController;
use App\Devices\Staff\Http\Controllers\TransactionsController;
use App\Devices\Staff\Http\Controllers\TransactionsExportController;
use App\Devices\Staff\Http\Middleware\ManagerMiddleware;
use App\Devices\Staff\Http\Middleware\OwnsResourceMiddleware;
use Illuminate\Support\Facades\Request;
use Illuminate\Support\Facades\Route;

// Prefix: /api/staff
Route::group(['prefix' => 'staff', 'middleware' => 'auth:sanctum'], function () {
    Route::get('/', function () {
        return response()->json(['path' => '/api/staff']);
    });

    // Employee Routes
    Route::group(['middleware' => ManagerMiddleware::class], function () {
        Route::get('employee', [EmployeeController::class, 'index'])->name('employee.index');
        Route::get('employee/archive', [ArchiveEmployeeController::class, 'index'])->name('employee.archive.index');
        Route::get('employee/export', [EmployeeExportController::class, 'index'])->name('employee.export.index');
        Route::post('employee', [EmployeeController::class, 'store'])->name('employee.store');
        Route::put('employee/password/{id}', [PasswordController::class, 'update'])->name('employee.password.update');
        Route::put('employee/archive/{id}', [ArchiveEmployeeController::class, 'destroy'])->name('employee.archive.destroy');
        Route::delete('employee/{id}', [EmployeeController::class, 'destroy'])->name('employee.destroy');
        Route::put('employee/{id}', [EmployeeController::class, 'update'])->name('employee.update');
    });
    Route::get('employee/{id}', [EmployeeController::class, 'show'])->name('employee.show');

    // Client Routes
    Route::get('client', [ClientController::class, 'index'])->name('client.index');
    Route::get('client/archive', [ArchiveClientController::class, 'index'])->name('client.archive.index');
    Route::get('client/export', [ClientExportController::class, 'index'])->name('client.export.index');
    Route::post('client', [ClientController::class, 'store'])->name('client.store');
    Route::group(['middleware' => ManagerMiddleware::class], function () {
        Route::put('client/archive/{id}', [ArchiveClientController::class, 'destroy'])->name('client.archive.destroy');
        Route::delete('client/{id}', [ClientController::class, 'destroy'])->name('client.destroy');
    });
    Route::put('client/{id}', [ClientController::class, 'update'])->name('client.update');
    Route::get('client/{id}', [ClientController::class, 'show'])->name('client.show');

    // Transaction Routes
    Route::get('transaction', [TransactionsController::class, 'index'])->name('transactions.index');
    Route::post('transaction', [TransactionsController::class, 'store'])->name('transactions.store');
    Route::get('transaction/archive', [ArchiveTransactionController::class, 'index'])->name('transaction.archive.index');
    Route::get('transaction/export', [TransactionsExportController::class, 'index'])->name('transaction.export.index');
    Route::get('transaction/{id}', [TransactionsController::class, 'show'])->name('transactions.show');
    Route::put('transaction/{id}', [TransactionsController::class, 'update'])->name('transactions.update');
    Route::delete('transaction/{id}', [TransactionsController::class, 'destroy'])->name('transactions.destroy');
    Route::put('transaction/archive/{id}', [ArchiveTransactionController::class, 'destroy'])->name('transaction.archive.destroy');

    // Order Routes
    Route::post('order', [OrderController::class, 'store'])->name('orders.store');
    Route::get('order/{id}', [OrderController::class, 'show'])->name('orders.show');
    Route::put('order/{id}', [OrderController::class, 'update'])->name('orders.update');

    // Activity Log Routes
    Route::group(['middleware' => ManagerMiddleware::class], function () {
        Route::get('activity-log', [ActivityLogController::class, 'index'])->name('logs.index');
    });

    // Item Routes
    Route::get('item', [ItemController::class, 'index'])->name('items.index');
    Route::get('item/archive', [ArchiveItemController::class, 'index'])->name('item.archive.index');
    Route::get('item/export', [ItemsExportController::class, 'index'])->name('item.export.index');
    Route::group(['middleware' => ManagerMiddleware::class], function () {
        Route::post('item', [ItemController::class, 'store'])->name('item.store');
        Route::put('item/archive/{id}', [ArchiveItemController::class, 'destroy'])->name('item.archive.destroy');
        Route::put('item/{id}', [ItemController::class, 'update'])->name('item.update');
        Route::delete('item/{id}', [ItemController::class, 'destroy'])->name('item.destroy');
    });
    Route::get('item/{id}', [ItemController::class, 'show'])->name('item.show');

    // Category Routes
    Route::get('category', [CategoryController::class, 'index'])->name('category.index');
    Route::get('category', [CategoryController::class, 'index'])->name('category.index');
    Route::get('category/archive', [ArchiveCategoryController::class, 'index'])->name('category.archive.index');
    Route::group(['middleware' => ManagerMiddleware::class], function () {
        Route::post('category', [CategoryController::class, 'store'])->name('category.store');
        Route::put('category/archive/{id}', [ArchiveCategoryController::class, 'destroy'])->name('category.archive.destroy');
        Route::put('category/{id}', [CategoryController::class, 'update'])->name('category.update');
        Route::delete('category/{id}', [CategoryController::class, 'destroy'])->name('category.destroy');
    });
    Route::get('category/{id}', [CategoryController::class, 'show'])->name('category.show');

    // Mode of Payment Routes
    Route::get('mop', [ModeOfPaymentController::class, 'index'])->name('mop.index');
    Route::get('mop/archive', [ArchiveModeOfPaymentController::class, 'index'])->name('mop.archive.index');
    Route::group(['middleware' => ManagerMiddleware::class], function () {
        Route::post('mop', [ModeOfPaymentController::class, 'store'])->name('mop.store');
        Route::put('mop/archive/{id}', [ArchiveModeOfPaymentController::class, 'destroy'])->name('mop.archive.destroy');
        Route::put('mop/{id}', [ModeOfPaymentController::class, 'update'])->name('mop.update');
        Route::delete('mop/{id}', [ModeOfPaymentController::class, 'destroy'])->name('mop.destroy');
    });
    Route::get('mop/{id}', [ModeOfPaymentController::class, 'show'])->name('mop.show');

    // Profile Routes
    Route::put('profile/password/{id}', [PasswordController::class, 'update'])->middleware(OwnsResourceMiddleware::class.':id')->name('profile.password.update');
    Route::put('profile/{id}', [EmployeeController::class, 'update'])->middleware(OwnsResourceMiddleware::class.':id');

    Route::get('user', function (Request $request) {
        return $request->user();
    });

    // Dashboard Routes
    Route::get('dashboard', [DashboardController::class, 'index'])->middleware('doNotCacheResponse')->name('dashboard.index');
    Route::get('dashboard/manager', [DashboardGraphController::class, 'index'])->middleware([ManagerMiddleware::class, 'doNotCacheResponse'])->name('dashboard.manager.index');

    //Transaction dropdown Routes
    Route::get('dropdown-data', [DropdownDataController::class, 'index'])->name('dropdown.index');

});
