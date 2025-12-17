<?php

namespace App\Domains\Employees\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class IndexEmployeeExportJob extends Job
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
            ->get(['id', 'first_name', 'middle_name', 'last_name', 'role', 'date_time', 'contact_number', 'created_at', 'updated_at', 'email', 'bio', 'image'])
            ->map(function ($employee) {
                return [
                    'id' => $employee->id,
                    'name' => $employee->getFullNameWithInitialAttribute(),
                    'role' => ucwords($employee->role),
                    'transactions' => $employee->transactions_count,
                    'most_recent_transaction' => $employee->transactions->first() ?
                     \Carbon\Carbon::parse($employee->transactions->first()->date_time)
                     : 'No transactions yet',
                    'bio' => $employee->bio,
                    'contact_number' => $employee->contact_number,
                    'email' => $employee->email,
                    'created_at' => $employee->created_at,
                    'updated_at' => $employee->updated_at,
                    'image' => $employee->image,
                ];
            });

        return response()->json($formatted, 200);
    }
}
