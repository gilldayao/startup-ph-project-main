<?php

namespace App\Services\Filters;

class MyClientsFilter
{
    public function apply($request, $query)
    {
        if ($request->client === 'My Clients') {
            $query->whereHas('transactions', function ($transactionQuery) {
                $transactionQuery->where('user_id', auth()->id());
            });
        }

        return $query;
    }
}
