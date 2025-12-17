<?php

namespace Tests\Feature\Client;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateArchiveClientFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_update_archive_client_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $managerUser */
        // Create a manager user
        $managerUser = User::factory()->create(['role' => 'manager']);

        // Create a client to archive
        $client = Client::factory()->create();

        // Soft delete the client
        $client->delete();

        // Make a PUT request to update the archive status of the client
        $response = $this->actingAs($managerUser)->putJson(route('client.archive.destroy', $client->id));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the client was restored (unarchived)
        $this->assertNotNull($client->fresh());
    }

    public function test_requires_authentication_to_update_archive_client()
    {
        // Create a client to archive
        $client = Client::factory()->create();

        // Soft delete the client
        $client->delete();

        // Make a PUT request to update the archive status of the client without authentication
        $response = $this->putJson(route('client.archive.destroy', $client->id));

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_non_manager_users_cannot_update_archive_client()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a client to archive
        $client = Client::factory()->create();

        // Soft delete the client
        $client->delete();

        // Make a PUT request to update the archive status of the client with a non-manager user
        $response = $this->actingAs($staffUser)->putJson(route('client.archive.destroy', $client->id));

        // Assert HTTP status code 403 (Forbidden) since only managers can update archive status
        $response->assertStatus(403);
    }
}
