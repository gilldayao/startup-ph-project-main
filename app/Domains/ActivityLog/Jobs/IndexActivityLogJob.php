<?php

namespace App\Domains\ActivityLog\Jobs;

use Illuminate\Http\Request;
use Spatie\Activitylog\Models\Activity;
use Vivid\Foundation\Job;

class IndexActivityLogJob extends Job
{
    /**
     * Execute the job.
     *
     * @return \Illuminate\Support\Collection
     */
    public function handle(Request $request)
    {
        $query = $request->input('search');
        $eventCategory = $request->input('action');
        $dateRange = $request->input('date');

        // Check if $dateRange is not set or null
        if (! isset($dateRange) || $dateRange === null) {
            $startDate = null;
            $endDate = null;
        } else {
            [$startDate, $endDate] = explode('/', $dateRange);
        }

        $activities = Activity::latest()
            ->join('users', 'activity_log.causer_id', '=', 'users.id')
            ->select('activity_log.*', 'users.first_name', 'users.last_name', 'users.role as causer_role', 'users.image')
            ->when($query, function ($queryBuilder) use ($query) {
                return $queryBuilder->where(function ($queryBuilder) use ($query) {
                    $queryBuilder->where('users.first_name', 'ilike', '%'.$query.'%')
                        ->orWhere('users.last_name', 'ilike', '%'.$query.'%');
                });
            })
            ->when($eventCategory, function ($queryBuilder) use ($eventCategory) {
                return $queryBuilder->where('event', 'ilike', '%'.$eventCategory.'%');
            })
            ->when($startDate && $endDate, function ($queryBuilder) use ($startDate, $endDate) {
                return $queryBuilder->whereBetween('activity_log.created_at', [now()->parse($startDate), now()->parse($endDate)->endOfDay()]);
            })
            ->get();

        return $activities;
    }
}
