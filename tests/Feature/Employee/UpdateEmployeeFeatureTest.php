<?php

namespace Tests\Feature\Employee;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class UpdateEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_updates_employee_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create an employee to update
        $employee = User::factory()->create();

        // Make a PUT request to update the employee
        $response = $this->actingAs($manager)->putJson('/api/staff/employee/'.$employee->id, [
            'first_name' => 'Updated',
            'last_name' => 'Employee',
            'role' => 'staff',
            'image' => UploadedFile::fake()->image('SampleImage1.jpg'),
            'contact_number' => '987654321',
            'email' => 'updated@example.com',
        ]);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the updated user data
        $response->assertJson([
            'first_name' => 'Updated',
            'last_name' => 'Employee',
            'role' => 'staff',
            'contact_number' => '987654321',
            'email' => 'updated@example.com',
        ]);

        // Assert that the user was actually updated in the database
        $this->assertDatabaseHas('users', [
            'id' => $employee->id,
            'first_name' => 'Updated',
            'last_name' => 'Employee',
            'contact_number' => '987654321',
            'email' => 'updated@example.com',
        ]);
    }

    public function test_requires_authentication_to_update_employee()
    {
        // Create an employee to update
        $employee = User::factory()->create();

        // Make a PUT request to update the employee without authentication
        $response = $this->putJson('/api/staff/employee/'.$employee->id, []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_validates_required_fields_when_updating_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create an employee to update
        $employee = User::factory()->create();

        // Make a PUT request with missing required fields
        $response = $this->actingAs($manager)->putJson('/api/staff/employee/'.$employee->id, []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['first_name', 'last_name', 'contact_number', 'email']);
    }

    public function test_soft_deleted_employees_are_not_editable()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create an employee
        $employee = User::factory()->create();

        // Soft delete the employee
        $employee->delete();

        // Make a PUT request to update the soft-deleted employee
        $response = $this->actingAs($manager)->putJson('/api/staff/employee/'.$employee->id, [
            'first_name' => 'Updated',
            'last_name' => 'Employee',
            'contact_number' => '987654321',
            'email' => 'updated@example.com',
        ]);

        // Assert HTTP status code 404 (Not Found) since the soft-deleted employee should not be found
        $response->assertStatus(404);
    }
}
