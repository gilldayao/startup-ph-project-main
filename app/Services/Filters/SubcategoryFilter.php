<?php

namespace App\Services\Filters;

class SubcategoryFilter
{
    public function apply($request, $query)
    {
        return $query
            ->where('subcategory', 'ilike', '%'.$request->subcategory.'%');
    }
}
