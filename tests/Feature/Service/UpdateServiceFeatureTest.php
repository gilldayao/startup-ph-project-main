<?php

namespace Tests\Feature\Service;

use App\Models\Category;
use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class UpdateServiceFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Create a category before each test
        Category::factory()->create();
    }

    public function test_updates_service_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a service to update
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a PUT request to update the service
        $response = $this->actingAs($manager)->putJson(route('item.update', $service->id), [
            'name' => 'Updated Service',
            'price' => 20.99,
            'image' => UploadedFile::fake()->image('SampleImage1.jpg'),
            'status' => 'active',
            'category_id' => $service->category_id,
            'subcategory' => 'service',
        ]);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the updated service data
        $response->assertJson([
            'name' => 'Updated Service',
            'price' => 20.99,
            'status' => 'active',
        ]);

        // Assert that the service was actually updated in the database
        $this->assertDatabaseHas('items', [
            'id' => $service->id,
            'name' => 'Updated Service',
            'price' => 20.99,
            'status' => 'active',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_update_service()
    {
        // Create a service to update
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a PUT request to update the service without authentication
        $response = $this->putJson(route('item.update', $service->id), []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_staff_cannot_access_update_service()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a service to update
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a PUT request to update the service with a staff user authenticated
        $response = $this->actingAs($staffUser)->putJson(route('item.update', $service->id), []);

        // Assert HTTP status code 403 (Forbidden) since only managers can update services
        $response->assertStatus(403);
    }

    public function test_validates_required_fields_when_updating_service()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a service to update
        $service = Item::factory()->create(['subcategory' => 'service']);

        // Make a PUT request with missing required fields
        $response = $this->actingAs($manager)->putJson(route('item.update', $service->id), []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['name', 'price', 'status', 'category_id']);
    }
}
