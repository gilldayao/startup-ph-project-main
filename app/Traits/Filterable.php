<?php

namespace App\Traits;

/**
 * @property array $filters
 */
trait Filterable
{
    public static function getFilters()
    {
        return static::$filters ?? [];
    }

    public function scopeFiltered($query, $request)
    {
        foreach (self::getFilters() as $filter) {
            $query = resolve($filter)->apply($request, $query);
        }

        return $query;
    }
}
