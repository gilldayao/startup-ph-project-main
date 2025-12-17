<?php

namespace Tests\Feature\Employee;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_employees()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample employees
        User::factory()->count(5)->create();

        // Make a GET request to the endpoint
        $response = $this->actingAs($manager)->getJson('/api/staff/employee');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of employees
        $response->assertJsonCount(6);

        // Assert that each employee in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'role',
                'transactions',
                'most_recent_transaction',
            ],
        ]);
    }

    public function test_filters_employees_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample employees with specific names
        User::factory()->create(['first_name' => 'John', 'last_name' => 'Doe']);
        User::factory()->create(['first_name' => 'Jane', 'last_name' => 'Doe']);
        User::factory()->create(['first_name' => 'Alice', 'last_name' => 'Smith']);

        // Make a GET request with search query for 'Doe'
        $response = $this->actingAs($manager)->getJson('/api/staff/employee?search=Doe');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only employees with 'Doe' in their names
        $response->assertJsonCount(2); // Expecting 2 employees with last name 'Doe'
    }

    public function test_handles_empty_employee_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($manager)->getJson('/api/staff/employee');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_soft_deleted_employees_are_not_shown()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample employees
        $employees = User::factory()->count(5)->create();

        // Soft delete one of the employees
        $employeeToDelete = $employees->first();
        $employeeToDelete->delete();

        // Make a GET request to the endpoint
        $response = $this->actingAs($manager)->getJson('/api/staff/employee');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the soft deleted employee is not included in the response
        $response->assertJsonMissing([$employeeToDelete->toArray()]);
    }

    public function test_indexing_employees_based_on_role()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create staff and manager users
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample employees with different roles
        User::factory()->create(['role' => 'staff']);
        User::factory()->create(['role' => 'staff']);
        User::factory()->create(['role' => 'manager']);

        // Make a GET request with role=staff query parameter
        $staffResponse = $this->actingAs($manager)->getJson('/api/staff/employee?role=staff');

        // Assert HTTP status code 200
        $staffResponse->assertStatus(200);

        // Assert that the response contains only staff employees
        $staffResponse->assertJsonCount(2); // Assuming there are 2 staff employees

        // Make a GET request with role=manager query parameter
        $managerResponse = $this->actingAs($manager)->getJson('/api/staff/employee?role=manager');

        // Assert HTTP status code 200
        $managerResponse->assertStatus(200);

        // Assert that the response contains only manager employees
        $managerResponse->assertJsonCount(2); // Assuming there is 2 manager employee
    }

    public function test_soft_deleted_employees_are_not_shown_when_filtering_by_role()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create staff user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample employees
        $employees = User::factory()->count(5)->create();

        // Soft delete one of the employees
        $employeeToDelete = $employees->first();
        $employeeToDelete->delete();

        // Make a GET request to the endpoint with role=staff query parameter
        $response = $this->actingAs($manager)->getJson('/api/staff/employee?category=staff');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the soft deleted employee is not included in the response
        $response->assertJsonMissing([$employeeToDelete->toArray()]);
    }
}
