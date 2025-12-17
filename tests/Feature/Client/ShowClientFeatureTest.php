<?php

namespace Tests\Feature\Client;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShowClientFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_show_existing_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a user (assuming authentication is set up)
        $user = User::factory()->create(['role' => 'manager']);

        // Create a client to be shown
        $client = Client::factory()->create();

        // Dispatch the job to show the client
        $response = $this->actingAs($user)->getJson(route('client.show', ['id' => $client->id]));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the response contains the client data
        $response->assertJson($client->toArray());
    }

    public function test_show_non_existing_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a user (assuming authentication is set up)
        $user = User::factory()->create(['role' => 'manager']);

        // Try to show a non-existing client
        $response = $this->actingAs($user)->getJson(route('client.show', ['id' => 999]));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }

    public function test_handle_soft_deleted_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a user (assuming authentication is set up)
        $user = User::factory()->create(['role' => 'manager']);

        // Create a client to be shown and soft delete it
        $client = Client::factory()->create();
        $client->delete();

        // Dispatch the job to show the soft deleted client
        $response = $this->actingAs($user)->getJson(route('client.show', ['id' => $client->id]));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }
}
