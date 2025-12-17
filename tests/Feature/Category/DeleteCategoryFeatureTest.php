<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_deletes_category_successfully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a category to delete
        $category = Category::factory()->create();

        // Make a DELETE request to delete the category as a manager
        $response = $this->actingAs($manager)->deleteJson(route('category.destroy', $category->id
        ),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Ensure the category is no longer in the database
        $this->assertSoftDeleted('categories', ['id' => $category->id]);
    }

    public function test_requires_authentication_to_delete_category()
    {
        // Create a category to delete
        $category = Category::factory()->create();

        // Make a DELETE request to delete the category without authentication
        $response = $this->deleteJson(route('category.destroy', $category->id
        ),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the category still exists in the database
        $this->assertDatabaseHas('categories', ['id' => $category->id]);
    }

    public function test_unauthenticated_user_cannot_delete_category()
    {
        // Create a category to delete
        $category = Category::factory()->create();

        // Make a DELETE request to delete the category without authentication
        $response = $this->deleteJson(route('category.destroy', $category->id
        ),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the category still exists in the database
        $this->assertDatabaseHas('categories', ['id' => $category->id]);
    }

    public function test_requires_manager_role_to_delete_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Make a DELETE request to delete the category without manager role
        $user = User::factory()->create(['role' => 'staff']);

        // Create a category to delete
        $category = Category::factory()->create();

        $response = $this->actingAs($user)->deleteJson(route('category.destroy', $category->id
        ),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 403 (Forbidden) since only managers can delete categories
        $response->assertStatus(403);

        // Ensure the category still exists in the database
        $this->assertDatabaseHas('categories', ['id' => $category->id]);
    }
}
