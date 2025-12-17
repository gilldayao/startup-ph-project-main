<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateArchiveServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_update_archive_service_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $managerUser */
        // Create a manager user (assuming authentication is set up)
        $managerUser = User::factory()->create(['role' => 'manager']);

        // Create an item to archive
        $item = Item::factory()->create();

        // Soft delete the item
        $item->delete();

        // Make a PUT request to update the archive status of the item
        $response = $this->actingAs($managerUser)->putJson(route('item.archive.destroy', $item->id));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the item was restored (unarchived)
        $this->assertNotNull($item->fresh());
    }

    public function test_requires_authentication_to_update_archive_service()
    {
        // Create an item to archive
        $item = Item::factory()->create();

        // Soft delete the item
        $item->delete();

        // Make a PUT request to update the archive status of the item without authentication
        $response = $this->putJson(route('item.archive.destroy', $item->id));

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_non_manager_users_cannot_update_archive_service()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create an item to archive
        $item = Item::factory()->create();

        // Soft delete the item
        $item->delete();

        // Make a PUT request to update the archive status of the item with a non-manager user
        $response = $this->actingAs($staffUser)->putJson(route('item.archive.destroy', $item->id));

        // Assert HTTP status code 403 (Forbidden) since only managers can update archive status
        $response->assertStatus(403);
    }
}
