<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShowCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_show_existing_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a category to be shown
        $category = Category::factory()->create();

        // Make a GET request to show the category
        $response = $this->actingAs($staffUser)->getJson(route('category.show', $category));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the response contains the category data
        $response->assertJson($category->toArray());
    }

    public function test_show_non_existing_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Try to show a non-existing category
        $response = $this->actingAs($staffUser)->getJson(route('category.show', 999));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }

    public function test_handle_soft_deleted_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a category to be shown
        $category = Category::factory()->create();

        // Soft delete the category
        $category->delete();

        // Make a GET request to show the soft deleted category
        $response = $this->actingAs($staffUser)->getJson(route('category.show', $category));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }
}
