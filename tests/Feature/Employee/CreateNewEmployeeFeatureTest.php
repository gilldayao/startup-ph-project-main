<?php

namespace Tests\Feature\Employee;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class CreateNewEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_creates_a_new_employee_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request to create a new employee
        $response = $this->actingAs($manager)->postJson('/api/staff/employee', [
            'first_name' => 'John',
            'last_name' => 'Doe',
            'role' => 'staff',
            'image' => UploadedFile::fake()->image('SampleImage1.jpg'),
            'contact_number' => '123456789',
            'email' => 'john@example.com',
            'password' => 'password123',
            'password_confirm' => 'password123',
        ]);

        // Assert HTTP status code 200
        $response->assertStatus(201);

        // Assert that the response contains the created user data
        $response->assertJson([
            'first_name' => 'John',
            'last_name' => 'Doe',
            'role' => 'staff',
            'contact_number' => '123456789',
            'email' => 'john@example.com',
        ]);

        // Assert that the user was actually created in the database
        $this->assertDatabaseHas('users', [
            'first_name' => 'John',
            'last_name' => 'Doe',
            'role' => 'staff',
            'contact_number' => '123456789',
            'email' => 'john@example.com',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_create_a_new_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a POST request to create a new employee with a staff user authenticated
        $response = $this->actingAs($staffUser)->postJson('/api/staff/employee', []);

        // Assert HTTP status code 403 (Forbidden) since only managers can create employees
        $response->assertStatus(403);
    }

    public function test_requires_authentication_to_create_a_new_employee()
    {
        // Make a POST request to create a new employee without authentication
        $response = $this->postJson('/api/staff/employee', []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_validates_required_fields_when_creating_a_new_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request with missing required fields
        $response = $this->actingAs($manager)->postJson('/api/staff/employee', []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['first_name', 'last_name', 'role', 'contact_number', 'email', 'password']);
    }
}
