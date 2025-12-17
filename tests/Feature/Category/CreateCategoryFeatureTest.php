<?php

namespace Tests\Feature\Category;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CreateCategoryFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_creates_new_category_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request to create a new category
        $response = $this->actingAs($manager)->postJson(route('category.store'), [
            'name' => 'New Category',
        ]);

        // Assert HTTP status code 201 (Created)
        $response->assertStatus(201);

        // Assert that the response contains the created category data
        $response->assertJson([
            'name' => 'New Category',
        ]);

        // Assert that the category was actually created in the database
        $this->assertDatabaseHas('categories', [
            'name' => 'New Category',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_create_new_category()
    {
        // Make a POST request to create a new category without authentication
        $response = $this->postJson(route('category.store'), []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_requires_manager_role_to_create_new_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Make a POST request to create a new category with a staff user authenticated
        $user = User::factory()->create(['role' => 'staff']);

        $response = $this->actingAs($user)->postJson(route('category.store'), []);

        // Assert HTTP status code 403 (Forbidden) since only managers can create categories
        $response->assertStatus(403);
    }

    public function test_validates_required_fields_when_creating_new_category()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request with missing required fields
        $response = $this->actingAs($manager)->postJson(route('category.store'), []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['name']);
    }
}
