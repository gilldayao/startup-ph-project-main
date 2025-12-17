<?php

namespace App\Domains\Transactions\Jobs;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Vivid\Foundation\Job;

class IndexTransactionsExportJob extends Job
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
    public function handle(Request $request)
    {
        $query = $request->input('search');
        $status = $request->input('status');
        $dateRange = $request->input('date');
        $employee = $request->input('employee');
        $client = $request->input('client');
        $mop = $request->input('mop');
        $service = $request->input('service');
        $category = $request->input('category');
        $services = explode(',', $service);

        [$startDate, $endDate] = $this->parseDateRange($dateRange);

        $transactions = Transaction::query()
            ->with(['orders.item', 'client', 'modeOfPayment'])
            ->when($query, function ($queryBuilder) use ($query) {
                $names = explode(' ', $query);
                $firstName = $names[0] ?? null;
                $lastName = $names[1] ?? null;

                $queryBuilder->orWhereHas('client', function ($clientQuery) use ($firstName, $lastName) {
                    $clientQuery->where(function ($query) use ($firstName, $lastName) {
                        $query->where('first_name', 'ilike', '%'.$firstName.'%')
                            ->where('last_name', 'ilike', '%'.$lastName.'%');
                    })
                        ->orWhere(function ($query) use ($firstName, $lastName) {
                            $query->where('first_name', 'ilike', '%'.$lastName.'%')
                                ->where('last_name', 'ilike', '%'.$firstName.'%');
                        });
                });
            })
            ->when($employee, function ($queryBuilder) use ($employee) {
                $queryBuilder->whereHas('users', function ($userQuery) use ($employee) {
                    $userQuery->where('users.id', $employee);
                });
            })
            ->when($client, function ($queryBuilder) use ($client) {
                $queryBuilder->where('client_id', '=', $client);
            })
            ->when($status, function ($queryBuilder) use ($status) {
                $queryBuilder->where('status', 'ilike', '%'.$status.'%');
            })
            ->when($mop, function ($queryBuilder) use ($mop) {
                $queryBuilder->whereHas('modeOfPayment', function ($mopQuery) use ($mop) {
                    $mopQuery->where('name', 'ILIKE', $mop);
                });
            })
            ->when($services && $services[0] !== '', function ($queryBuilder) use ($services) {
                $queryBuilder->whereHas('orders.item', function ($itemQuery) use ($services) {
                    $itemQuery->whereIn('name', $services);
                });
            })
            ->when($category, function ($queryBuilder) use ($category) {
                $queryBuilder->whereHas('orders.item.category', function ($categoryQuery) use ($category) {
                    $categoryQuery->where('name', 'ILIKE', $category);
                });
            })
            ->when($startDate && $endDate, function ($queryBuilder) use ($startDate, $endDate) {
                $queryBuilder->whereBetween('date_time', [now()->parse($startDate), now()->parse($endDate)->endOfDay()]);
            })
            ->orderBy('date_time', 'desc')
            ->get();

        $transactionsJSON = $transactions->map(function ($transaction) {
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
                'payment' => '₱'.number_format($transaction->total, 2, '.', ','),
                'transact_status' => $transaction->status,
                'timestamp' => $transaction->date_time->isoFormat('MMMM D, YYYY HH:mm:ss'),
                'notes' => $transaction->notes,
                'discount' => '₱'.number_format($transaction->discount, 2, '.', ','),
                'ref_number' => $transaction->ref_number,
            ];
        });

        return response()->json($transactionsJSON);
    }

    protected function parseDateRange($dateRange)
    {
        if (! $dateRange) {
            return [null, null];
        }

        [$startDate, $endDate] = explode('/', $dateRange);

        return [$startDate, $endDate];
    }
}
