<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexArchiveServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_returns_a_list_of_soft_deleted_services()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted services
        Item::factory()->count(5)->create(['status' => 'inactive', 'deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of soft deleted services
        $response->assertJsonCount(5);

        // Assert that each soft deleted service in the response has the expected fields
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

    public function test_filters_soft_deleted_services_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted services with specific names
        Item::factory()->create(['name' => 'Service A', 'status' => 'inactive', 'deleted_at' => now()]);
        Item::factory()->create(['name' => 'Service B', 'status' => 'inactive', 'deleted_at' => now()]);
        Item::factory()->create(['name' => 'Service C', 'status' => 'inactive', 'deleted_at' => now()]);

        // Make a GET request with search query for 'Service A'
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item/archive?search=Service A');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only soft deleted services with 'Service A' in their names
        $response->assertJsonCount(1); // Expecting 1 soft deleted service with name 'Service A'
    }

    public function test_handles_empty_soft_deleted_service_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_filters_soft_deleted_services_by_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a sample category
        $category = Category::factory()->create(['name' => 'Category A']);
        $category2 = Category::factory()->create(['name' => 'Category B']);

        // Create sample services with specific category
        Item::factory()->create(['category_id' => $category->id, 'status' => 'inactive', 'deleted_at' => now()]);
        Item::factory()->create(['category_id' => $category->id, 'status' => 'inactive', 'deleted_at' => now()]);
        Item::factory()->create(['category_id' => $category2->id, 'status' => 'inactive', 'deleted_at' => now()]); // Create a service with a different category

        // Make a GET request with category query parameter
        $response = $this->actingAs($staffUser)->getJson("/api/staff/item/archive?category={$category->name}");

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only services with the specified category
        $response->assertJsonCount(2); // Expecting 2 services with the same category
    }

    public function test_filters_soft_deleted_services_by_subcategory()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample services with specific subcategory
        Item::factory()->create(['subcategory' => 'service', 'status' => 'inactive', 'deleted_at' => now()]);
        Item::factory()->create(['subcategory' => 'item', 'status' => 'inactive', 'deleted_at' => now()]);
        Item::factory()->create(['subcategory' => 'service', 'status' => 'inactive', 'deleted_at' => now()]);

        // Make a GET request with subcategory query parameter
        $response = $this->actingAs($staffUser)->getJson('/api/staff/item/archive?subcategory=service');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only services with the specified subcategory
        $response->assertJsonCount(2); // Expecting 2 services with the same subcategory
    }

    public function test_unauthenticated_user_cannot_access_archive_service_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson('/api/staff/item/archive');

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
