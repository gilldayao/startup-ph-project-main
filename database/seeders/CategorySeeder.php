<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\App;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Category::factory()->createMany([
            ['name' => 'Hair Styling'],
            ['name' => 'Hair Treatment'],
            ['name' => 'Nail Care'],
            ['name' => 'Foot Care'],
            ['name' => 'Massage'],
            ['name' => 'Eyebrows'],
        ]);

        if (App::environment('local')) {
            \App\Models\Category::factory(5)->create(function () {
                return [
                    'deleted_at' => now(),
                    'archived_reason' => fake()->sentence(),
                ];
            });
        }
    }
}
