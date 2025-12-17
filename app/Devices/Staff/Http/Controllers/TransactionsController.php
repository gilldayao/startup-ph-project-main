<?php

namespace App\Devices\Staff\Http\Controllers;

use App\Devices\Staff\Features\CreateNewTransactionFeature;
use App\Devices\Staff\Features\DeleteTransactionFeature;
use App\Devices\Staff\Features\IndexTransactionsFeature;
use App\Devices\Staff\Features\ShowTransactionFeature;
use App\Devices\Staff\Features\UpdateTransactionFeature;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Spatie\Activitylog\Facades\CauserResolver;
use Vivid\Foundation\Http\Controller;

class TransactionsController extends Controller
{
    /**
     * The authenticated user who is considered as the "causer" for activity logging.
     *
     * @var \Illuminate\Contracts\Auth\Authenticatable|null
     */
    protected $causer;

    /**
     * Create a new EmployeeController instance.
     *
     * This constructor sets the authenticated user as the "causer" for activity logging
     * using Spatie\Activitylog\Facades\CauserResolver.
     */
    public function __construct()
    {
        $this->causer = auth()->user();
        CauserResolver::setCauser($this->causer);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return $this->serve(IndexTransactionsFeature::class);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        return $this->serve(CreateNewTransactionFeature::class);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return $this->serve(ShowTransactionFeature::class, ['transaction' => Transaction::findOrFail($id)]);
    }

    /**
     * Display the specified resource using slug.
     */
    public function showUsingSlug(Transaction $transaction)
    {
        return $this->serve(ShowTransactionFeature::class, ['transaction' => $transaction]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(string $id)
    {
        return $this->serve(UpdateTransactionFeature::class, ['transaction' => Transaction::findOrFail($id)]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        return $this->serve(DeleteTransactionFeature::class, ['transaction' => Transaction::findOrFail($id)]);
    }
}
