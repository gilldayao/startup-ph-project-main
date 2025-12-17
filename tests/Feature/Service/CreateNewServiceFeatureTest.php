<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class CreateNewServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_creates_new_service_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request to create a new service
        $response = $this->actingAs($manager)->postJson('/api/staff/item', [
            'name' => 'New Service',
            'price' => 20.99,
            'status' => 'active',
            'image' => UploadedFile::fake()->image('SampleImage1.jpg'),
            'category_id' => Category::first()->id,
            'subcategory' => 'service',
        ]);

        // Assert HTTP status code 201 (Created)
        $response->assertStatus(201);

        // Assert that the response contains the created service data
        $response->assertJson([
            'name' => 'New Service',
            'price' => 20.99,
            'status' => 'active',
        ]);

        // Assert that the service was actually created in the database
        $this->assertDatabaseHas('items', [
            'name' => 'New Service',
            'price' => 20.99,
            'status' => 'active',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_create_new_service()
    {
        // Make a POST request to create a new service without authentication
        $response = $this->postJson('/api/staff/item', []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_requires_manager_role_to_create_new_service()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Make a POST request to create a new service with a staff user authenticated
        $user = User::factory()->create(['role' => 'staff']);

        $response = $this->actingAs($user)->postJson('/api/staff/item', []);

        // Assert HTTP status code 403 (Forbidden) since only managers can create services
        $response->assertStatus(403);
    }

    public function test_validates_required_fields_when_creating_new_service()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request with missing required fields
        $response = $this->actingAs($manager)->postJson('/api/staff/item', []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['name', 'price', 'status', 'category_id']);
    }
}
