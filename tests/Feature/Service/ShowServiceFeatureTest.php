<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShowServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_show_existing_item()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create an item to be shown
        $item = Item::factory()->create();

        // Make a GET request to show the item
        $response = $this->actingAs($staffUser)->getJson(route('item.show', $item));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the response contains the item data
        $response->assertJson($item->toArray());
    }

    public function test_show_non_existing_item()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Try to show a non-existing item
        $response = $this->actingAs($staffUser)->getJson(route('item.show', 999));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }

    public function test_handle_soft_deleted_item()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create an item to be shown
        $item = Item::factory()->create();

        // Soft delete the item
        $item->delete();

        // Make a GET request to show the soft deleted item
        $response = $this->actingAs($staffUser)->getJson(route('item.show', $item));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }
}
