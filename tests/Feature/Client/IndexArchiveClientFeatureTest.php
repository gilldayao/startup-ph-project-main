<?php

namespace Tests\Feature\Client;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexArchiveClientFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_soft_deleted_clients()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted clients
        Client::factory()->count(5)->create(['deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/client/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of soft deleted clients
        $response->assertJsonCount(5);

        // Assert that each soft deleted client in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'number_of_transactions',
                'most_recent_transaction',
            ],
        ]);
    }

    public function test_filters_soft_deleted_clients_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted clients with specific names
        Client::factory()->create(['first_name' => 'John', 'last_name' => 'Doe', 'deleted_at' => now()]);
        Client::factory()->create(['first_name' => 'Jane', 'last_name' => 'Doe', 'deleted_at' => now()]);
        Client::factory()->create(['first_name' => 'Alice', 'last_name' => 'Smith', 'deleted_at' => now()]);

        // Make a GET request with search query for 'Doe'
        $response = $this->actingAs($staffUser)->getJson('/api/staff/client/archive?search=Doe');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only soft deleted clients with 'Doe' in their names
        $response->assertJsonCount(2); // Expecting 2 soft deleted clients with last name 'Doe'
    }

    public function test_handles_empty_soft_deleted_client_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/client/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_unauthenticated_user_cannot_access_archive_client_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson('/api/staff/client/archive');

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
