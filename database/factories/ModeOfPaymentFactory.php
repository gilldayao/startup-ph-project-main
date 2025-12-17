<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\App;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ModeOfPayment>
 */
class ModeOfPaymentFactory extends Factory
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
                storage_path('app/public/modes_of_payment'),
                800,
                600
            );
            $fakerImageUrl = 'modes_of_payment/'.basename($fakerImageGenerated);
        }

        return [
            'name' => $this->faker->word(),
            'image' => $fakerImageUrl,
        ];
    }
}
