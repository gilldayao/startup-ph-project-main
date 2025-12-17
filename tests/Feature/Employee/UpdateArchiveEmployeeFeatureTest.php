<?php

namespace App\Devices\Staff\Tests\Features;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateArchiveEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_restore_soft_deleted_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'manager']);

        // Create a soft deleted employee
        $employee = User::factory()->create(['deleted_at' => now()]);

        // Make a PUT request to the endpoint to restore the employee
        $response = $this->actingAs($staffUser)->putJson(route('employee.archive.destroy', $employee));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the employee is restored
        $this->assertNull($employee->refresh()->deleted_at);
    }

    public function test_unauthenticated_user_cannot_restore_employee()
    {
        // Create a soft deleted employee
        $employee = User::factory()->create(['deleted_at' => now()]);

        // Make a PUT request to the endpoint without authentication
        $response = $this->putJson(route('employee.archive.destroy', $employee));

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);

        // Assert that the employee is still soft deleted
        $this->assertNotNull($employee->refresh()->deleted_at);
    }
}
