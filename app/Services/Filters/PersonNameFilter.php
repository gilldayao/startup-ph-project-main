<?php

namespace App\Services\Filters;

class PersonNameFilter
{
    public function apply($request, $query)
    {
        return $query->whereRaw("CONCAT(first_name, ' ', last_name) ILIKE ?", ['%'.$request->search.'%']);
    }
}
