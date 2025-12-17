<?php

namespace Tests\Feature\Transactions;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexArchiveTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Create sample Transactions
        Client::factory(3)->create();
        ModeOfPayment::factory(3)->create();
    }

    public function test_returns_a_list_of_soft_deleted_transactions()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted employees
        Transaction::factory()->count(5)->create(['deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/transaction/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of soft deleted employees
        $response->assertJsonCount(5);

        // Assert that each soft deleted employee in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'name',
                'service',
                'payment',
                'transact_status',
                'timestamp',
            ],
        ]);
    }

    public function test_filters_soft_deleted_transactions_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);
        $client = Client::factory()->create();

        // Create sample soft deleted transaction with specific client id
        Transaction::factory()->count(5)->create(['client_id' => $client->id, 'deleted_at' => now()]);

        // Make a GET request with search query for client name
        $response = $this->actingAs($staffUser)->getJson('/api/staff/transaction/archive?search='.$client->first_name);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only soft deleted transactions with similar client name
        $response->assertJsonCount(5);
    }

    public function test_handles_empty_soft_deleted_transaction_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson('/api/staff/transaction/archive');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_filters_soft_deleted_transction_by_status()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create staff and manager users
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted employees with different roles
        Transaction::factory()->create(['status' => 'pending', 'deleted_at' => now()]);
        Transaction::factory()->create(['status' => 'pending', 'deleted_at' => now()]);
        Transaction::factory()->create(['status' => 'paid', 'deleted_at' => now()]);

        // Make a GET request with role=staff query parameter
        $staffResponse = $this->actingAs($staffUser)->getJson('/api/staff/transaction/archive?status=pending');

        // Assert HTTP status code 200
        $staffResponse->assertStatus(200);

        // Assert that the response contains only soft deleted staff employees
        $staffResponse->assertJsonCount(2); // Assuming there are 2 soft deleted staff employees

        // Make a GET request with role=manager query parameter
        $managerResponse = $this->actingAs($staffUser)->getJson('/api/staff/transaction/archive?status=paid');

        // Assert HTTP status code 200
        $managerResponse->assertStatus(200);

        // Assert that the response contains only soft deleted manager employees
        $managerResponse->assertJsonCount(1); // Assuming there is 1 soft deleted manager employee
    }

    public function test_unauthenticated_user_cannot_access_archive_transaction_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson('/api/staff/transaction/archive');

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }

    public function test_unauthenticated_user_cannot_access_archive_transaction_endpoint_with_role_filter()
    {
        // Make a GET request to the endpoint with role filter without authentication
        $response = $this->getJson('/api/staff/employee/tansaction?status=pending');

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
