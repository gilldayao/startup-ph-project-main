<?php

namespace Tests\Feature\Client;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexClientFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_clients()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample clients
        Client::factory()->count(5)->create();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/client');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of clients
        $response->assertJsonCount(5); // Adjust count according to the number of clients created

        // Assert that each client in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'number_of_transactions',
                'most_recent_transaction',
            ],
        ]);
    }

    public function test_filters_clients_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample clients with specific names
        Client::factory()->create(['first_name' => 'John', 'last_name' => 'Doe']);
        Client::factory()->create(['first_name' => 'Jane', 'last_name' => 'Doe']);
        Client::factory()->create(['first_name' => 'Alice', 'last_name' => 'Smith']);

        // Make a GET request with search query for 'Doe'
        $response = $this->actingAs($staffUser)->getJson('/api/staff/client?search=Doe');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only clients with 'Doe' in their names
        $response->assertJsonCount(2); // Expecting 2 clients with last name 'Doe'
    }

    public function test_soft_deleted_clients_are_not_shown()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample clients
        $clients = Client::factory()->count(5)->create();

        // Soft delete one of the clients
        $clientToDelete = $clients->first();
        $clientToDelete->delete();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/client');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the soft deleted client is not included in the response
        $response->assertJsonMissing([$clientToDelete->toArray()]);
    }

    public function test_requires_authentication()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson('/api/staff/client');

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }
}
