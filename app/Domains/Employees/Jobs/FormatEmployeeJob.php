<?php

namespace App\Domains\Employees\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class FormatEmployeeJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Builder $users)
    {
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $formatted = $this->users->withCount('transactions')
            ->with(['transactions' => function ($query) {
                $query->latest();
            }])
            ->orderBy('role')
            ->orderBy('last_name', 'asc')
            ->get(['id', 'first_name', 'middle_name', 'last_name', 'role', 'date_time', 'image'])
            ->map(function ($employee) {
                return [
                    'id' => $employee->id,
                    'name' => $employee->getFullNameWithInitialAttribute(),
                    'role' => ucwords($employee->role),
                    'transactions' => $employee->transactions_count,
                    'most_recent_transaction' => $employee->transactions->first() ?
                     \Carbon\Carbon::parse($employee->transactions->first()->date_time)
                     : 'No transactions yet',
                    'image' => $employee->image,
                    'archived_reason' => $employee->archived_reason,
                ];
            });

        return response()->json($formatted, 200);
    }
}
