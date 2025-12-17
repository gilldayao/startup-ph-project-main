<?php

namespace App\Devices\Staff\Tests\Features;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdatePasswordFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_updates_employee_password_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create an employee
        $employee = User::factory()->create();

        // Make a PUT request to update the employee password
        $response = $this->actingAs($manager)->putJson('/api/staff/employee/password/'.$employee->id, [
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ]);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the updated user data
        $response->assertJson($employee->fresh()->toArray());
    }

    public function test_manager_can_update_employee_password()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        $manager = User::factory()->create(['role' => 'manager']);
        $employee = User::factory()->create();

        $requestData = [
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ];

        $response = $this->actingAs($manager)->putJson('/api/staff/employee/password/'.$employee->id, $requestData);

        $response->assertStatus(200);
        $this->assertTrue(password_verify($requestData['password'], $employee->fresh()->password));
    }

    public function test_unauthenticated_user_cannot_update_employee_password()
    {
        $employee = User::factory()->create();

        $requestData = [
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ];

        $response = $this->putJson('/api/staff/employee/password/'.$employee->id, $requestData);

        $response->assertStatus(401);
    }

    public function test_validates_required_fields_when_updating_employee_password()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        $manager = User::factory()->create(['role' => 'manager']);
        $employee = User::factory()->create();

        $response = $this->actingAs($manager)->putJson('/api/staff/employee/password/'.$employee->id, []);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['password', 'password_confirm']);
    }

    public function test_old_password_must_match_current_password()
    {
        $oldPassword = 'oldpassword123'; // Old password before updating

        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        $manager = User::factory()->create(['role' => 'manager', 'password' => bcrypt($oldPassword)]);

        $requestData = [
            'password_old' => '123oldpassword', // Incorrect old password
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ];

        $response = $this->actingAs($manager)->putJson('/api/staff/employee/password/'.$manager->id, $requestData);

        $response->assertStatus(422);
    }

    public function test_non_manager_or_non_employee_cannot_update_password()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $employee1 */
        $employee1 = User::factory()->create(['role' => 'staff']);
        $employee2 = User::factory()->create();
        /** @var \Illuminate\Contracts\Auth\Authenticatable $nonManagerNonEmployee */
        $nonManagerNonEmployee = User::factory()->create(['role' => 'staff']);

        $requestData = [
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ];

        // Attempting to update password of employee1
        $response = $this->actingAs($nonManagerNonEmployee)->putJson('/api/staff/employee/password/'.$employee1->id, $requestData);

        $response->assertStatus(403);

        // Attempting to update password of employee2
        $response = $this->actingAs($employee1)->putJson('/api/staff/employee/password/'.$employee2->id, $requestData);

        $response->assertStatus(403);
    }

    public function test_soft_deleted_employees_cannot_have_password_updated()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        $manager = User::factory()->create(['role' => 'manager']);
        $employee = User::factory()->create();

        $employee->delete();

        $requestData = [
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ];

        $response = $this->actingAs($manager)->putJson('/api/staff/employee/password/'.$employee->id, $requestData);

        $response->assertStatus(404);
    }
}
