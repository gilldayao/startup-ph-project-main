<?php

namespace Tests\Feature\Client;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class CreateClientFeatureTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    public function test_can_create_client_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a user user (assuming authentication is set up)
        $user = User::factory()->create();

        // Mock client and address data
        $clientData = [
            'first_name' => $this->faker->firstName,
            'middle_name' => $this->faker->lastName,
            'last_name' => $this->faker->lastName,
            'contact_number' => $this->faker->phoneNumber,
            'email' => $this->faker->unique()->safeEmail,
            'notes' => $this->faker->sentence,
        ];
        $addressData = [
            'street' => $this->faker->streetAddress,
            'barangay' => $this->faker->word,
            'city' => $this->faker->city,
        ];

        $data = array_merge($clientData, $addressData);

        // Authenticate as user and make POST request
        $response = $this->actingAs($user)->postJson(route('client.store'), $data);

        // Assert response status code 201 (Created)
        $response->assertStatus(201);

        // Assert response contains expected client data
        $response->assertJson($clientData);

        // Assert that client and address were created in the database
        $this->assertDatabaseHas('clients', $clientData);
        $this->assertDatabaseHas('addresses', $addressData);
    }

    public function test_requires_authentication()
    {
        // Make a request without authentication
        $response = $this->postJson(route('client.store'), []);

        // Assert response status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_validates_required_fields()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Mock authenticated manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a request with missing required fields
        $response = $this->actingAs($manager)->postJson(route('client.store'), []);

        // Assert response status code 422 (Unprocessable Entity)
        $response->assertStatus(422)
            // Assert response contains validation errors for required fields
            ->assertJsonValidationErrors(['first_name', 'last_name']);
    }
}
