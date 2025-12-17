<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_mode_of_payments()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample mode of payments
        ModeOfPayment::factory()->count(5)->create();

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('mop.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of mode of payments
        $response->assertJsonCount(5); // Adjust count according to the number of mode of payments created

        // Assert that each mode of payment in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'number_of_transactions',
            ],
        ]);
    }

    public function test_filters_mode_of_payments_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample mode of payments with specific names
        ModeOfPayment::factory()->create(['name' => 'Mode A']);
        ModeOfPayment::factory()->create(['name' => 'Mode B']);
        ModeOfPayment::factory()->create(['name' => 'Mode C']);

        // Make a GET request with search query for 'Mode A'
        $response = $this->actingAs($staffUser)->getJson(route('mop.index').'?search=Mode A');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only mode of payments with 'Mode A' in their names
        $response->assertJsonCount(1); // Expecting 1 mode of payment with name 'Mode A'
    }

    public function test_handles_empty_mode_of_payment_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('mop.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_unauthenticated_user_cannot_access_mode_of_payment_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson(route('mop.index'));

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
