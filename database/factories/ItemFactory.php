<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\App;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Item>
 */
class ItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        if (App::environment('testing') || App::environment('local')) {
            $fakerImageUrl = $this->faker->imageUrl(800, 600);
        } else {
            $fakerImageGenerated = $this->faker->image(
                storage_path('app/public/items'),
                800,
                600
            );
            $fakerImageUrl = 'items/'.basename($fakerImageGenerated);
        }

        return [
            'category_id' => $this->faker->randomElement(Category::pluck('id')->toArray()),
            'subcategory' => $this->faker->randomElement(['item', 'service']),
            'name' => $this->faker->word,
            'status' => $this->faker->randomElement(['active', 'active', 'active', 'inactive']),
            'image' => $fakerImageUrl,
            'price' => $this->faker->randomFloat(2, 1, 1000),
            'description' => $this->faker->paragraph,
        ];
    }
}
