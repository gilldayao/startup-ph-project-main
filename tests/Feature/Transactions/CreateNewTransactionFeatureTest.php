<?php

namespace Tests\Feature\Transactions;

use App\Models\Client;
use App\Models\ModeOfPayment;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CreateNewTransactionFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_creates_a_new_transaction_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();
        $client = Client::factory()->create();
        $modeOfPayment = ModeOfPayment::factory()->create();
        $dummyDate = Carbon::now();

        $response = $this->actingAs($staff)->postJson('/api/staff/transaction', [
            'status' => 'pending',
            'notes' => 'test-note',
            'discount' => '0',
            'user_id' => (string) $staff->id,
            'client_id' => $client->id,
            'mode_of_payment_id' => $modeOfPayment->id,
            'total' => '100',
            'date_time' => $dummyDate->toDateTimeString(),
            'service_id' => '1',
            'order_payment' => '1',
            'items_json' => '[{}]',
        ]);

        // Assert HTTP status code 201
        $response->assertStatus(201);

        // Assert that the response has the expected JSON structure
        $response->assertJsonStructure([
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
        $this->assertTrue($dummyDate->diffInMinutes($responseTimestamp) < 1);

        // Assert that the transaction was actually created in the database
        $this->assertDatabaseHas('transactions', [
            'status' => 'pending',
            'notes' => 'test-note',
            'discount' => '0',
            'client_id' => $client->id,
            'mode_of_payment_id' => $modeOfPayment->id,
            'total' => '100',
            'date_time' => $dummyDate->toDateTimeString(),
        ]);

        // Retrieve the created transaction ID from the response
        $transactionId = $response->json('id');

        // Assert that the pivot table contains the correct entry
        $this->assertDatabaseHas('transaction_user', [
            'user_id' => $staff->id,
            'transaction_id' => $transactionId,
        ]);
    }

    public function test_validates_required_fields_when_creating_a_new_transaction()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */

        // Create an authenticated user  (assuming authentication is set up)
        $staff = User::factory()->create();

        // Make a POST request with missing required fields
        $response = $this->actingAs($staff)->postJson('/api/staff/transaction', []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['status', 'user_id', 'client_id', 'mode_of_payment_id']);
    }

    public function test_requires_authentication_to_create_a_new_transaction()
    {
        // Make a POST request to create a new employee without authentication
        $response = $this->postJson('/api/staff/employee', []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }
}
