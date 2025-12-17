<?php

namespace Tests\Feature\Employee;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexArchiveEmployeeFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_soft_deleted_employees()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample soft deleted employees
        User::factory()->count(5)->create(['deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($manager)->getJson('/api/staff/employee/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of soft deleted employees
        $response->assertJsonCount(5);

        // Assert that each soft deleted employee in the response has the expected fields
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

    public function test_filters_soft_deleted_employees_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample soft deleted employees with specific names
        User::factory()->create(['first_name' => 'John', 'last_name' => 'Doe', 'deleted_at' => now()]);
        User::factory()->create(['first_name' => 'Jane', 'last_name' => 'Doe', 'deleted_at' => now()]);
        User::factory()->create(['first_name' => 'Alice', 'last_name' => 'Smith', 'deleted_at' => now()]);

        // Make a GET request with search query for 'Doe'
        $response = $this->actingAs($manager)->getJson('/api/staff/employee/archive?search=Doe');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only soft deleted employees with 'Doe' in their names
        $response->assertJsonCount(2); // Expecting 2 soft deleted employees with last name 'Doe'
    }

    public function test_handles_empty_soft_deleted_employee_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a staff user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($manager)->getJson('/api/staff/employee/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_filters_soft_deleted_employees_by_role()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create staff and manager users
        $manager = User::factory()->create(['role' => 'manager']);

        // Create sample soft deleted employees with different roles
        User::factory()->create(['role' => 'staff', 'deleted_at' => now()]);
        User::factory()->create(['role' => 'staff', 'deleted_at' => now()]);
        User::factory()->create(['role' => 'manager', 'deleted_at' => now()]);

        // Make a GET request with role=staff query parameter
        $staffResponse = $this->actingAs($manager)->getJson('/api/staff/employee/archive?role=staff');

        // Assert HTTP status code 200
        $staffResponse->assertStatus(200);

        // Assert that the response contains only soft deleted staff employees
        $staffResponse->assertJsonCount(2); // Assuming there are 2 soft deleted staff employees
    }

    public function test_unauthenticated_user_cannot_access_archive_employee_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson('/api/staff/employee/archive');

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }

    public function test_unauthenticated_user_cannot_access_archive_employee_endpoint_with_role_filter()
    {
        // Make a GET request to the endpoint with role filter without authentication
        $response = $this->getJson('/api/staff/employee/archive?category=staff');

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
