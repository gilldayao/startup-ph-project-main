<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_categories()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample categories
        Category::factory()->count(5)->create();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('category.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of categories
        $response->assertJsonCount(5); // Adjust count according to the number of categories created

        // Assert that each category in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'number_of_transactions',
            ],
        ]);
    }

    public function test_filters_categories_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample categories with specific names
        Category::factory()->create(['name' => 'Category A']);
        Category::factory()->create(['name' => 'Category B']);
        Category::factory()->create(['name' => 'Category C']);

        // Make a GET request with search query for 'Category A'
        $response = $this->actingAs($staffUser)->getJson(route('category.index').'?search=Category A');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only categories with 'Category A' in their names
        $response->assertJsonCount(1); // Expecting 1 category with name 'Category A'
    }

    public function test_handles_empty_category_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('category.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_soft_deleted_categories_are_not_shown()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a soft-deleted category
        Category::factory()->create(['deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('category.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the soft-deleted category is not included in the response
        $response->assertJsonMissing(['deleted_at' => null]);
    }

    public function test_unauthenticated_user_cannot_access_category_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson(route('category.index'));

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
