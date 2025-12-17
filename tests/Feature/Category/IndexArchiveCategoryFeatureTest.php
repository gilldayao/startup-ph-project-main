<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexArchiveCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_soft_deleted_categories()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted categories
        Category::factory()->count(5)->create(['deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('category.archive.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of soft deleted categories
        $response->assertJsonCount(5);

        // Assert that each soft deleted category in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'number_of_transactions',
            ],
        ]);
    }

    public function test_filters_soft_deleted_categories_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted categories with specific names
        Category::factory()->create(['name' => 'Category A', 'deleted_at' => now()]);
        Category::factory()->create(['name' => 'Category B', 'deleted_at' => now()]);
        Category::factory()->create(['name' => 'Category C', 'deleted_at' => now()]);

        // Make a GET request with search query for 'Category A'
        $response = $this->actingAs($staffUser)->getJson(route('category.archive.index').'?search=Category A');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only soft deleted categories with 'Category A' in their names
        $response->assertJsonCount(1); // Expecting 1 soft deleted category with name 'Category A'
    }

    public function test_handles_empty_soft_deleted_category_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('category.archive.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_unauthenticated_user_cannot_access_archive_category_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson(route('category.archive.index'));

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
