<?php

namespace App\Services\Filters;

class NameFilter
{
    public function apply($request, $query)
    {
        return $query
            ->where('name', 'ilike', '%'.$request->search.'%');
    }
}
