<?php

namespace Tests\Feature\Transaction;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\Transaction;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_updates_transaction_with_valid_data()
    {
        // Create authenticated user (assuming authentication is set up)
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        // Create a transaction to update. Client and MOP are needed for the transaction.
        $client = Client::factory()->create();
        $modeOfPayment = ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create([
            'client_id' => $client->id,
            'mode_of_payment_id' => $modeOfPayment->id,
        ]);
        // Attach the transaction to the user in the pivot table
        $transaction->users()->attach($staff->id);

        // Make a PUT request to update the transaction
        $response = $this->actingAs($staff)->putJson('/api/staff/transaction/'.$transaction->id, [
            'slug' => 'Updated-Slug',
            'status' => 'paid',
            'notes' => 'Updated-Note',
            'discount' => '100',
            'user_id' => (string) $staff->id,
            'client_id' => $client->id,
            'mode_of_payment_id' => $modeOfPayment->id,
            'total' => '200', // Update total as needed
            'date_time' => Carbon::now()->toDateTimeString(), // Update with a dummy date if needed
            'service_id' => '1',
            'order_payment' => '1',
            'items_json' => '[{}]',
        ]);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response has the expected JSON structure
        $response->assertJsonStructure([
            'slug',
            'status',
            'notes',
            'discount',
            'client_id',
            'mode_of_payment_id',
            'total',
            'date_time',
        ]);

        // Get the timestamp from the response
        $responseTimestamp = Carbon::parse($response->json('date_time'));

        // Assert that the timestamp is within an acceptable range (e.g., within 1 minute)
        $this->assertTrue($responseTimestamp->diffInMinutes(Carbon::now()) < 1);

        // Assert that the transaction was actually updated in the database
        $this->assertDatabaseHas('transactions', [
            'id' => $transaction->id,
            'slug' => 'Updated-Slug',
            'status' => 'paid',
            'notes' => 'Updated-Note',
            'discount' => '100',
            'client_id' => $client->id,
            'mode_of_payment_id' => $modeOfPayment->id,
            'total' => '200', // Update with the expected total
        ]);

        // Assert that the pivot table contains the correct entry
        $this->assertDatabaseHas('transaction_user', [
            'user_id' => $staff->id,
            'transaction_id' => $transaction->id,
        ]);
    }

    public function test_validates_required_fields_when_updating_transaction()
    {
        // Create authenticated user (assuming authentication is set up)
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        //Create a transaction to update. Client and MOP are needed for transaction.
        Client::factory()->create();
        ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create();

        // Make a PUT request with missing required fields
        $response = $this->actingAs($staff)->putJson('/api/staff/transaction/'.$transaction->id, []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['status', 'user_id', 'client_id', 'mode_of_payment_id']);
    }

    public function test_soft_deleted_transactions_are_not_editable()
    {
        // Create authenticated user (assuming authentication is set up)
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        //Create a transaction to update. Client and MOP are needed for transaction.
        Client::factory()->create();
        ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create();

        // Soft delete the employee
        $transaction->delete();

        // Make a PUT request to update the soft-deleted employee
        $response = $this->actingAs($staff)->putJson('/api/staff/transaction/'.$transaction->id, [
            'slug' => 'Updated-Slug',
            'status' => 'paid',
            'notes' => 'Updated-Note',
            'discount' => '100',
            'user_id' => $transaction->user_id,
            'client_id' => $transaction->client_id,
            'mode_of_payment_id' => $transaction->mode_of_payment_id,
        ]);

        // Assert HTTP status code 404 (Not Found) since the soft-deleted employee should not be found
        $response->assertStatus(404);
    }

    public function test_requires_authentication_to_update_transaction()
    {
        //Create a transaction to update. Client and MOP are needed for transaction.
        User::factory()->create();
        Client::factory()->create();
        ModeOfPayment::factory()->create();
        $transaction = Transaction::factory()->create();

        // Make a PUT request to update the employee without authentication
        $response = $this->putJson('/api/staff/transaction/'.$transaction->id, []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }
}
