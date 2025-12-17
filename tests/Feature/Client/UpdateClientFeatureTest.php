<?php

namespace Tests\Feature\Client;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class UpdateClientFeatureTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    public function test_can_update_client_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a client to update
        $client = Client::factory()->create();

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

        // Merge client and address data
        $data = array_merge($clientData, $addressData);

        // Make a PUT request to update the client with the merged data
        $response = $this->actingAs($manager)->putJson(route('client.update', ['id' => $client->id]), $data);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response JSON contains the updated client data
        $response->assertJsonFragment($clientData);

        // Assert that the client was actually updated in the database
        $this->assertDatabaseHas('clients', $clientData);
        $this->assertDatabaseHas('addresses', $addressData);
    }

    public function test_requires_authentication_to_update_client()
    {
        // Create a client to update
        $client = Client::factory()->create();

        // Make a PUT request to update the client without authentication
        $response = $this->putJson(route('client.update', ['id' => $client->id]), []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_validates_required_fields_when_updating_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a client to update
        $client = Client::factory()->create();

        // Make a PUT request with missing required fields
        $response = $this->actingAs($manager)->putJson(route('client.update', ['id' => $client->id]), []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['first_name', 'last_name']);
    }
}
