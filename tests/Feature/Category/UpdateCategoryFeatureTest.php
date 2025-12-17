<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_update_category_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $managerUser */
        // Create a manager user (assuming authentication is set up)
        $managerUser = User::factory()->create(['role' => 'manager']);

        // Create a category to update
        $category = Category::factory()->create();

        // Make a PUT request to update the category
        $response = $this->actingAs($managerUser)->putJson(route('category.update', $category->id), [
            'name' => 'Updated Category Name',
        ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the category was updated in the database
        $this->assertDatabaseHas('categories', [
            'id' => $category->id,
            'name' => 'Updated Category Name',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_update_category()
    {
        // Create a category to update
        $category = Category::factory()->create();

        // Make a PUT request to update the category without authentication
        $response = $this->putJson(route('category.update', $category->id), ['name' => 'Updated Category Name']);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_requires_manager_role_to_update_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a staff user (assuming authentication is set up)
        $user = User::factory()->create(['role' => 'staff']);

        // Create a category to update
        $category = Category::factory()->create();

        // Make a PUT request to update the category with a non-manager user
        $response = $this->actingAs($user)->putJson(route('category.update', $category->id), ['name' => 'Updated Category Name']);

        // Assert HTTP status code 403 (Forbidden) since only managers can update categories
        $response->assertStatus(403);
    }

    public function test_validates_required_fields_when_updating_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a category to update
        $category = Category::factory()->create();

        // Make a PUT request with missing required fields
        $response = $this->actingAs($manager)->putJson(route('category.update', $category->id), []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['name']);
    }
}
