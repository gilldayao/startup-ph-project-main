<?php

namespace App\Domains\Transactions\Jobs;

use App\Devices\Staff\Http\Requests\TransactionRequest;
use App\Models\Order;
use App\Models\Transaction;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class CreateNewTransactionJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct()
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle(TransactionRequest $request)
    {
        DB::beginTransaction();
        try {
            $transactionData = $request->validated(); // Get all validated data
            $transaction = Transaction::create($transactionData);
            $userIds = explode(',', $request->input('user_id'));
            $items = $request->input('items_json');

            // Log pivot table changes
            if ($userIds) {
                $users = \App\Models\User::whereIn('id', $userIds)->get();

                $userNames = $users->map(function ($user) {
                    return $user->first_name.' '.$user->last_name;
                })->implode(', ');

                $logDetails = [
                    'attributes' => [
                        'assigned_employees' => $userNames,
                    ],
                ];

                activity()
                    ->performedOn($transaction)
                    ->withProperties($logDetails)
                    ->event('created')
                    ->log('Assigned Employee/s to Transaction');

                foreach ($userIds as $userId) {
                    $transaction->users()->attach(trim($userId));
                }
            }

            if (is_array($items)) {
                foreach ($items as $item) {
                    Order::create([
                        'transaction_id' => $transaction->id,
                        'item_id' => $item['serviceId'],
                        'payment' => $item['price'],
                        'item_count' => $item['qty'],
                    ]);
                }
            }
            DB::commit();

            return response()->json($transaction, 201);
        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
