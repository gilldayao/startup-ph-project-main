<?php

namespace App\Services\Filters;

class ItemCategoryFilter
{
    public function apply($request, $query)
    {
        return $query->whereHas('category', function ($categoryQuery) use ($request) {
            return $categoryQuery->where('name', 'ilike', '%'.$request->category.'%');
        });
    }
}
