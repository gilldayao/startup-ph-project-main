<?php

namespace App\Domains\Transactions\Jobs;

use Illuminate\Database\Eloquent\Collection;
use Vivid\Foundation\Job;

class FormatTransactionsJob extends Job
{
    private $transactions;

    /**
     * Create a new job instance.
     */
    public function __construct(Collection $transactions)
    {
        $this->transactions = $transactions;
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $formatted = $this->transactions->map(function ($transaction) {
            $orders = $transaction->orders->map(function ($order) {
                return [
                    'service' => $order->item->name,
                    'payment' => $order->payment,
                ];
            });

            if ($orders->isEmpty()) {
                $orders->push([
                    'service' => '',
                    'payment' => 0,
                ]);
            }

            return [
                'id' => $transaction->id,
                'name' => $transaction->client->first_name.' '.$transaction->client->last_name,
                'service' => $orders->pluck('service')->implode(', '),
                'payment' => number_format($transaction->total, 2, '.', ''),
                'transact_status' => $transaction->status,
                'timestamp' => $transaction->date_time,
            ];
        });

        return response()->json($formatted, 200);
    }
}
