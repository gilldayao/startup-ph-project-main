<?php

namespace App\Domains\Item\Jobs;

use Illuminate\Database\Eloquent\Builder;
use Vivid\Foundation\Job;

class IndexitemsExportJob extends Job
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
            ->get(['id', 'name', 'price', 'category_id', 'subcategory', 'status', 'image', 'description', 'created_at', 'updated_at'])
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'price' => '₱'.number_format($item->price, 2, '.', ','),
                    'category_id' => $item->category->name ?? null,
                    'subcategory' => $item->subcategory,
                    'number_of_items_sold' => $item->orders_count,
                    'status' => $item->status,
                    'image' => $item->image,
                    'description' => $item->description,
                    'created_at' => $item->created_at,
                    'updated_at' => $item->updated_at,

                ];
            });

        return response()->json($formatted, 200);
    }
}
