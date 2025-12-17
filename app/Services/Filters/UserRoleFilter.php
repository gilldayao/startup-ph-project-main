<?php

namespace App\Services\Filters;

class UserRoleFilter
{
    public function apply($request, $query)
    {
        return $query
            ->where('role', 'ilike', '%'.$request->role.'%');
    }
}
