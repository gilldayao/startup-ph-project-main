<?php

namespace Tests\Feature\Transactions;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShowTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_show_existing_transaction()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        // Create sample Transactions
        Client::factory(3)->create();
        ModeOfPayment::factory(3)->create();
        $transaction = Transaction::factory()->create();

        // Dispatch the job to show the transaction
        $response = $this->actingAs($staff)->getJson(route('transactions.show', $transaction->id));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the response contains the transaction data
        $response->assertJson($transaction->toArray());
    }

    public function test_show_non_existing_transaction()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        // Try to show a non-existing transaction
        $response = $this->actingAs($staff)->getJson(route('transactions.show', 999));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }

    public function test_handle_soft_deleted_transaction()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        // Create sample Transaction to be shown
        Client::factory()->create();
        ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create();

        // Soft delete the transaction
        $transaction->delete();

        // Dispatch the job to show the soft deleted transaction
        $response = $this->actingAs($staff)->getJson(route('transactions.show', $transaction->id));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }
}
