<?php

namespace Tests\Feature\Employee;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_deletes_employee_successfully()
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
    }

    public function test_requires_authentication_and_manager_role_to_delete_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create an employee to delete
        $employee = User::factory()->create(['role' => 'staff']);

        // Make a DELETE request to delete the employee with a staff user authenticated
        $response = $this->actingAs($staffUser)->deleteJson('/api/staff/employee/'.$employee->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 403 (Forbidden) since only managers can delete employees
        $response->assertStatus(403);

        // Ensure the employee still exists in the database
        $this->assertDatabaseHas('users', ['id' => $employee->id]);
    }

    public function test_requires_authentication_to_delete_employee()
    {
        // Create an employee to delete
        $employee = User::factory()->create(['role' => 'staff']);

        // Make a DELETE request to delete the employee without authentication
        $response = $this->deleteJson('/api/staff/employee/'.$employee->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the employee still exists in the database
        $this->assertDatabaseHas('users', ['id' => $employee->id]);
    }
}
