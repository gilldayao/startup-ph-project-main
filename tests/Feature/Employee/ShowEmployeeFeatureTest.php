<?php

namespace Tests\Feature\Employee;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShowEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_show_existing_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a user to be shown
        $user = User::factory()->create();

        // Dispatch the job to show the employee
        $response = $this->actingAs($manager)->getJson(route('employee.show', $user));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the response contains the user data
        $response->assertJson($user->toArray());
    }

    public function test_show_non_existing_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Try to show a non-existing user
        $response = $this->actingAs($manager)->getJson(route('employee.show', 999));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }

    public function test_handle_soft_deleted_employee()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a user to be shown
        $user = User::factory()->create();

        // Soft delete the user
        $user->delete();

        // Dispatch the job to show the soft deleted employee
        $response = $this->actingAs($manager)->getJson(route('employee.show', $user));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }
}
