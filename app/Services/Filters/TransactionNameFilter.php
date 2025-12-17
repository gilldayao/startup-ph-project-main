<?php

namespace App\Services\Filters;

class TransactionNameFilter
{
    public function apply($request, $query)
    {
        return $query->where(function ($query) use ($request) {
            $query->where('clients.first_name', 'ilike', '%'.$request->search.'%')
                ->orWhere('clients.last_name', 'ilike', '%'.$request->search.'%')
                ->orWhere('users.first_name', 'ilike', '%'.$request->search.'%')
                ->orWhere('users.last_name', 'ilike', '%'.$request->search.'%');
        });
    }
}
