<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_deletes_service_successfully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a service to delete
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a DELETE request to delete the service as a manager
        $response = $this->actingAs($manager)->deleteJson('/api/staff/item/'.$service->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Refresh the service instance to fetch the updated data from the database
        $service->refresh();

        // Assert that the service was soft deleted
        $this->assertSoftDeleted('items', ['id' => $service->id]);
    }

    public function test_requires_authentication_to_delete_service()
    {
        // Create a service to delete
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a DELETE request to delete the service without authentication
        $response = $this->deleteJson('/api/staff/item/'.$service->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the service still exists in the database
        $this->assertDatabaseHas('items', ['id' => $service->id]);
    }

    public function test_unauthenticated_user_cannot_delete_service()
    {
        // Create a service to delete
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a DELETE request to delete the service without authentication
        $response = $this->deleteJson('/api/staff/item/'.$service->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the service still exists in the database
        $this->assertDatabaseHas('items', ['id' => $service->id]);
    }

    public function test_requires_manager_role_to_delete_service()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Make a DELETE request to delete the service without manager role
        $user = User::factory()->create(['role' => 'staff']);

        // Create a service to delete
        $service = Item::factory()->create(['subcategory' => 'service']);

        $response = $this->actingAs($user)->deleteJson('/api/staff/item/'.$service->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 403 (Forbidden) since only managers can delete services
        $response->assertStatus(403);

        // Ensure the service still exists in the database
        $this->assertDatabaseHas('items', ['id' => $service->id]);
    }
}
