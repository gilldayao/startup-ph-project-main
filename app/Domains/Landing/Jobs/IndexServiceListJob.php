<?php

namespace App\Domains\Landing\Jobs;

use App\Models\Category;
use Vivid\Foundation\Job;

class IndexServiceListJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct()
    {

    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        $categories = Category::with(['items' => function ($query) {
            $query->where('status', 'active')->whereNull('items.deleted_at');
        }])->get();

        $serviceList = $categories->map(function ($category) {
            return [
                'category' => $category->name,
                'services' => $category->items->map(function ($item) {
                    return [
                        'title' => $item->name,
                        'description' => $item->description,
                        'image' => $item->image,
                    ];
                }),

            ];
        });

        return $serviceList->toArray();
    }
}
