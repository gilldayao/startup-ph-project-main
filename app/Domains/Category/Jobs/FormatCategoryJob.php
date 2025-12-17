<?php

namespace App\Domains\Category\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class FormatCategoryJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Builder $categories)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $formatted = $this->categories->with(['items' => function ($query) {
            $query->withCount('orders');
        }])
            ->orderBy('name')
            ->get()
            ->map(function ($category) {
                $numberOfTransactions = $category->items->sum('orders_count');

                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'number_of_transactions' => $numberOfTransactions,
                    'archived_reason' => $category->archived_reason,
                ];
            });

        return response()->json($formatted, 200);
    }
}
