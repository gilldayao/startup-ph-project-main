<?php

namespace Tests\Feature\Client;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteClientFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_delete_client_successfully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a client to delete
        $client = Client::factory()->create();

        // Acting as the manager user, make a DELETE request to delete the client
        $response = $this->actingAs($manager)->deleteJson(route('client.destroy', ['id' => $client->id]),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Refresh the client instance to fetch the updated data from the database
        $client->refresh();

        // Assert that the client was soft deleted
        $this->assertSoftDeleted('clients', ['id' => $client->id]);
    }

    public function test_requires_authentication_and_manager_role_to_delete_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a non-manager user
        $user = User::factory()->create(['role' => 'staff']);

        // Create a client to delete
        $client = Client::factory()->create();

        // Make a DELETE request to delete the client with a non-manager user authenticated
        $response = $this->actingAs($user)->deleteJson(route('client.destroy', ['id' => $client->id]),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 403 (Forbidden) since only managers can delete clients
        $response->assertStatus(403);

        // Ensure the client still exists in the database
        $this->assertDatabaseHas('clients', ['id' => $client->id]);
    }

    public function test_requires_authentication_to_delete_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a client to delete
        $client = Client::factory()->create();

        // Make a DELETE request to delete the client without authentication
        $response = $this->deleteJson(route('client.destroy', ['id' => $client->id]),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the client still exists in the database
        $this->assertDatabaseHas('clients', ['id' => $client->id]);
    }
}
