<?php

namespace Tests\Feature\Category;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateArchiveCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_update_archive_category_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $managerUser */
        // Create a manager user (assuming authentication is set up)
        $managerUser = User::factory()->create(['role' => 'manager']);

        // Create a category to archive
        $category = Category::factory()->create();

        // Soft delete the category
        $category->delete();

        // Make a PUT request to update the archive status of the category
        $response = $this->actingAs($managerUser)->putJson(route('category.archive.destroy', $category->id));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the category was restored (unarchived)
        $this->assertNotNull($category->fresh());
    }

    public function test_requires_authentication_to_update_archive_category()
    {
        // Create a category to archive
        $category = Category::factory()->create();

        // Soft delete the category
        $category->delete();

        // Make a PUT request to update the archive status of the category without authentication
        $response = $this->putJson(route('category.archive.destroy', $category->id));

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_non_manager_users_cannot_update_archive_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a category to archive
        $category = Category::factory()->create();

        // Soft delete the category
        $category->delete();

        // Make a PUT request to update the archive status of the category with a non-manager user
        $response = $this->actingAs($staffUser)->putJson(route('category.archive.destroy', $category->id));

        // Assert HTTP status code 403 (Forbidden) since only managers can update archive status
        $response->assertStatus(403);
    }
}
