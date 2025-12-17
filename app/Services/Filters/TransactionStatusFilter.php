<?php

namespace App\Services\Filters;

class TransactionStatusFilter
{
    public function apply($request, $query)
    {
        return $query
            ->join('clients', 'transactions.client_id', '=', 'clients.id')
            ->join('users', 'transactions.user_id', '=', 'users.id')
            ->where('status', 'ilike', '%'.$request->category.'%');
    }
}
