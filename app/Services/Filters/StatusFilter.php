<?php

namespace App\Services\Filters;

class StatusFilter
{
    public function apply($request, $query)
    {
        return $query
            ->where('status', 'like', '%'.$request->status.'%');
    }
}
