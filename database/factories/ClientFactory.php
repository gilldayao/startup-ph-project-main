<?php

namespace Database\Factories;

use App\Models\Address;
use App\Models\Client;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Client>
 */
class ClientFactory extends Factory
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

        return [
            'first_name' => $firstName,
            'middle_name' => $middleName,
            'last_name' => $lastName,
            'contact_number' => fake()->phoneNumber,
            'email' => fake()->unique()->safeEmail(),
            'notes' => fake()->paragraph(),
        ];
    }

    public function configure()
    {
        return $this->afterCreating(function (Client $client) {
            $client->address()->save(Address::factory()->make());
        });

    }
}
