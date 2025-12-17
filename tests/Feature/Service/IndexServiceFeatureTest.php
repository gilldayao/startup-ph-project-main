<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_returns_a_list_of_items()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample items
        Item::factory()->count(5)->create();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of items
        $response->assertJsonCount(5); // Adjust count according to the number of items created

        // Assert that each item in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'price',
                'category',
                'subcategory',
                'number_of_items_sold',
                'status',
            ],
        ]);
    }

    public function test_filters_items_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample items with specific names
        Item::factory()->create(['name' => 'Item A']);
        Item::factory()->create(['name' => 'Item B']);
        Item::factory()->create(['name' => 'Item C']);

        // Make a GET request with search query for 'Item A'
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item?search=Item A');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only items with 'Item A' in their names
        $response->assertJsonCount(1); // Expecting 1 item with name 'Item A'
    }

    public function test_soft_deleted_items_are_not_shown()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample items
        $items = Item::factory()->count(5)->create();

        // Soft delete one of the items
        $itemToDelete = $items->first();
        $itemToDelete->delete();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the soft deleted item is not included in the response
        $response->assertJsonMissing([$itemToDelete->toArray()]);
    }

    public function test_filters_items_by_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a sample category
        $category = Category::factory()->create(['name' => 'Category A']);
        $category2 = Category::factory()->create(['name' => 'Category B']);

        // Create sample items with specific category
        Item::factory()->create(['category_id' => $category->id]);
        Item::factory()->create(['category_id' => $category->id]);
        Item::factory()->create(['category_id' => $category2->id]); // Create an item with a different category

        // Make a GET request with category query parameter
        $response = $this->actingAs($staffUser)->getJson("/api/staff/item?category={$category->name}");

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only items with the specified category
        $response->assertJsonCount(2); // Expecting 2 items with the same category
    }

    public function test_filters_items_by_subcategory()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample items with specific subcategory
        Item::factory()->create(['subcategory' => 'item']);
        Item::factory()->create(['subcategory' => 'service']);
        Item::factory()->create(['subcategory' => 'service']);

        // Make a GET request with subcategory query parameter
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item?subcategory=service');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only items with the specified subcategory
        $response->assertJsonCount(2); // Expecting 2 items with the same subcategory
    }

    public function test_requires_authentication()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson('/api/staff/item');

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }
}
