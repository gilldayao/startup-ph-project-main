<?php

namespace Tests\Feature\ActivityLog;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class IndexActivityLogFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_logs_created_entries()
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

        // Make a GET request to access the activity log
        $response = $this->actingAs($manager)->getJson('/api/staff/activity-log');

        // Assert that the create activity was logged correctly
        $response->assertJsonFragment([
            'log_name' => 'user',
            'description' => 'Created Employee',
            'causer_id' => $manager->id,
        ]);
    }

    public function test_logs_edited_entries()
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

        // Make a GET request to access the activity log
        $response = $this->actingAs($manager)->getJson('/api/staff/activity-log');

        // Assert that the update activity was logged correctly
        $response->assertJsonFragment([
            'log_name' => 'user',
            'description' => 'Updated Employee',
            'causer_id' => $manager->id,
        ]);
    }

    public function test_logs_archived_entries()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create an employee to delete
        $employee = User::factory()->create(['role' => 'staff']);

        // Acting as the manager user, make a DELETE request to delete the employee
        $response = $this->actingAs($manager)->deleteJson('/api/staff/employee/'.$employee->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Refresh the employee instance to fetch the updated data from the database
        $employee->refresh();

        // Assert that the employee was soft deleted
        $this->assertSoftDeleted('users', ['id' => $employee->id]);

        // Make a GET request to access the activity log
        $response = $this->actingAs($manager)->getJson('/api/staff/activity-log');

        // Assert that the delete activity was logged correctly
        $response->assertJsonFragment([
            'log_name' => 'user',
            'description' => 'Deleted Employee',
            'causer_id' => $manager->id,
        ]);
    }

    public function test_logs_restored_entries()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a soft deleted employee
        $employee = User::factory()->create(['deleted_at' => now()]);

        // Make a PUT request to the endpoint to restore the employee
        $response = $this->actingAs($manager)->putJson(route('employee.archive.destroy', $employee));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the employee is restored
        $this->assertNull($employee->refresh()->deleted_at);

        // Make a GET request to access the activity log
        $response = $this->actingAs($manager)->getJson('/api/staff/activity-log');

        // Assert that the restore activity was logged correctly
        $response->assertJsonFragment([
            'log_name' => 'user',
            'description' => 'Restored Employee',
            'causer_id' => $manager->id,
        ]);
    }

    public function test_requires_authentication_and_manager_role_to_access_activity_logs()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a DELETE request to delete the employee with a staff user authenticated
        $response = $this->actingAs($staffUser)->getJson('/api/staff/activity-log');

        // Assert HTTP status code 403 (Forbidden) since only managers can delete employees
        $response->assertStatus(403);
    }
}
