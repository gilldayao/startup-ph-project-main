<?php

namespace Tests\Feature\Transactions;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_deletes_transaction_successfully()
    {
        // Create authenticated user (assuming authentication is set up)
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        //Create a transaction to update. Client and MOP are needed for transaction.
        Client::factory()->create();
        ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create();

        // Acting as the manager user, make a DELETE request to delete the transaction
        $response = $this->actingAs($staff)->deleteJson('/api/staff/transaction/'.$transaction->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Refresh the transaction instance to fetch the updated data from the database
        $transaction->refresh();

        // Assert that the transaction was soft deleted
        $this->assertSoftDeleted('transactions', ['id' => $transaction->id]);
    }

    public function test_requires_authentication_to_delete_transaction()
    {
        //Create a transaction to delete. Client and MOP are needed for transaction.
        User::factory()->create();
        Client::factory()->create();
        ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create();

        // Make a DELETE request to delete the transaction without authentication
        $response = $this->deleteJson('/api/staff/transaction/'.$transaction->id,
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the transaction still exists in the database
        $this->assertDatabaseHas('transactions', ['id' => $transaction->id]);
    }
}
