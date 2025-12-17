<?php

namespace Database\Factories;

use App\Models\Address;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $firstName = $this->faker->firstName;
        $middleName = $this->faker->firstName;
        $lastName = $this->faker->lastName;

        if (App::environment('testing') || App::environment('local')) {
            $fakerImageUrl = $this->faker->imageUrl(800, 600);
        } else {
            $fakerImageGenerated = $this->faker->image(
                storage_path('app/public/avatars'),
                800,
                600
            );
            $fakerImageUrl = 'avatars/'.basename($fakerImageGenerated);
        }

        return [
            'first_name' => $firstName,
            'middle_name' => $middleName,
            'last_name' => $lastName,
            'image' => $fakerImageUrl,
            'role' => fake()->randomElement(['staff', 'manager']),
            'contact_number' => fake()->phoneNumber,
            'email' => fake()->unique()->safeEmail(),
            'bio' => fake()->paragraph(),
            'email_verified_at' => now(),
            'password' => 'password', // password
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
