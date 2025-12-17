<?php

namespace Tests\Feature\Transactions;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateArchiveTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Create sample Transactions
        User::factory()->create(['role' => 'staff']);
        Client::factory(3)->create();
        ModeOfPayment::factory(3)->create();
    }

    public function test_authenticated_user_can_restore_soft_deleted_transaction()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a soft deleted employee
        $transaction = Transaction::factory()->create(['deleted_at' => now()]);

        // Make a PUT request to the endpoint to restore the employee
        $response = $this->actingAs($staffUser)->putJson(route('transaction.archive.destroy', $transaction->id));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the employee is restored
        $this->assertNull($transaction->refresh()->deleted_at);
    }

    public function test_unauthenticated_user_cannot_restore_employee()
    {
        // Create a soft deleted employee
        $transaction = Transaction::factory()->create(['deleted_at' => now()]);

        // Make a PUT request to the endpoint without authentication
        $response = $this->putJson(route('transaction.archive.destroy', $transaction));

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);

        // Assert that the employee is still soft deleted
        $this->assertNotNull($transaction->refresh()->deleted_at);
    }
}
