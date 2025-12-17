<?php

namespace App\Domains\Transactions\Jobs;

use App\Devices\Staff\Http\Requests\TransactionRequest;
use App\Models\Order;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Vivid\Foundation\Job;

class UpdateTransactionJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Transaction $transaction)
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
            // Fetch the old user names
            $oldUserIds = $this->transaction->users->pluck('id')->toArray();
            $oldUsers = User::whereIn('id', $oldUserIds)->get();
            $oldUserNames = $oldUsers->map(function ($user) {
                return $user->first_name.' '.$user->last_name;
            })->implode(', ');

            // Update the transaction with validated data
            $this->transaction->update($request->validated());

            // Update the pivot table for users
            $userIds = explode(',', $request->input('user_id'));
            $this->transaction->users()->sync($userIds);

            // Fetch the new user names
            $newUsers = User::whereIn('id', $userIds)->get();
            $newUserNames = $newUsers->map(function ($user) {
                return $user->first_name.' '.$user->last_name;
            })->implode(', ');

            // Log the changes
            $logDetails = [
                'attributes' => [
                    'assigned_employees' => $newUserNames,
                ],
                'old' => [
                    'assigned_employees' => $oldUserNames,
                ],
            ];

            activity()
                ->performedOn($this->transaction)
                ->withProperties($logDetails)
                ->event('updated')
                ->log('Updated Assigned Employee/s for Transaction');

            // Update or create the orders
            $items = $request->input('items_json');

            // Update the orders of the transaction
            if (is_array($items)) {
                foreach ($items as $item) {
                    $orderId = $item['orderId'] ?? null;

                    if ($orderId) {
                        Order::where('id', $orderId)->update([
                            'item_id' => $item['serviceId'],
                            'payment' => $item['price'],
                            'item_count' => $item['qty'],
                        ]);
                    } else {
                        Order::create([
                            'transaction_id' => $this->transaction->id,
                            'item_id' => $item['serviceId'],
                            'payment' => $item['price'],
                            'item_count' => $item['qty'],
                        ]);
                    }
                }
            }

            // Delete orders that are not present in the updated items list
            $existingOrderIds = collect($items)->pluck('orderId')->filter();
            Order::where('transaction_id', $this->transaction->id)
                ->whereNotIn('id', $existingOrderIds)
                ->delete();

            DB::commit();

            return response()->json($this->transaction, 200);
        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
