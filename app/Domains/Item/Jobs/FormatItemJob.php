<?php

namespace App\Domains\Item\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class FormatItemJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private Builder $items)
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $formatted = $this->items->withCount('orders')
            ->with('category')
            ->orderBy('status')
            ->orderBy('subcategory')
            ->orderBy('name', 'asc')
            ->get(['id', 'name', 'price', 'category_id', 'subcategory', 'status', 'image'])
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'price' => $item->price,
                    'category' => $item->category->name ?? null,
                    'subcategory' => $item->subcategory,
                    'number_of_items_sold' => $item->orders_count,
                    'status' => $item->status,
                    'image' => $item->image,
                    'archived_reason' => $item->archived_reason,
                ];
            });

        return response()->json($formatted, 200);
    }
}
