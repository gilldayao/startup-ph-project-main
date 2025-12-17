<?php

namespace App\Domains\Orders\Jobs;

use App\Models\Order;
use App\Models\Transaction;
use Vivid\Foundation\Job;

class IndexOrderJob extends Job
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
    public function handle()
    {
        $orders = Order::where('transaction_id', $this->transaction->id)->get();

        if ($orders->isEmpty()) {
            return response()->json(['error' => 'Orders not found for the given transaction'], 404);
        }

        $ordersWithItems = $orders->map(function ($order) {
            $itemName = $order->item ? $order->item->name : null;
            $itemPrice = $order->item ? $order->item->price : null;
            $orderArray = $order->toArray();
            unset($orderArray['item']);

            return array_merge($orderArray, ['name' => $itemName, 'price' => $itemPrice]);
        });

        return response()->json($ordersWithItems);
    }
}
