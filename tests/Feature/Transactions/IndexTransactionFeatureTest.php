<?php

namespace Tests\Feature\Transactions;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_transactions()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        // Create sample Transactions
        Client::factory(3)->create();
        ModeOfPayment::factory(3)->create();
        Transaction::factory(2)->create();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staff)->getJson('/api/staff/transaction');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of Transactions
        $response->assertJsonCount(2);

        // Assert that each transaction in the response has the expected fields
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

    public function test_handles_empty_transaction_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        // Create a staff user (assuming authentication is set up)
        $staff = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staff)->getJson('/api/staff/transaction');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_filters_transaction_by_status()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample transactions with specific slugs
        Client::factory(3)->create();
        ModeOfPayment::factory(3)->create();
        Transaction::factory()->create(['status' => 'paid']);
        Transaction::factory()->create(['status' => 'paid']);
        Transaction::factory()->create(['status' => 'pending']);

        // Make a GET request with query for paid'
        $response = $this->actingAs($staffUser)->getJson('/api/staff/transaction?status=paid');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only transactions with 'test-slug'
        $response->assertJsonCount(2); // Expecting 2 employees with slug test-slug'
    }
    //TODO: SOFT DELETED SHOULD NOT SHOW
}
