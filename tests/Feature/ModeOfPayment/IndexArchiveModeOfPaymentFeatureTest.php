<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexArchiveModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_soft_deleted_mode_of_payments()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted mode of payments
        ModeOfPayment::factory()->count(5)->create(['deleted_at' => now()]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('mop.archive.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of soft deleted mode of payments
        $response->assertJsonCount(5);

        // Assert that each soft deleted mode of payment in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'name',
                'number_of_transactions',
            ],
        ]);
    }

    public function test_filters_soft_deleted_mode_of_payments_by_name()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create sample soft deleted mode of payments with specific names
        ModeOfPayment::factory()->create(['name' => 'Mode A', 'deleted_at' => now()]);
        ModeOfPayment::factory()->create(['name' => 'Mode B', 'deleted_at' => now()]);
        ModeOfPayment::factory()->create(['name' => 'Mode C', 'deleted_at' => now()]);

        // Make a GET request with search query for 'Mode A'
        $response = $this->actingAs($staffUser)->getJson(route('mop.archive.index').'?search=Mode A');

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains only soft deleted mode of payments with 'Mode A' in their names
        $response->assertJsonCount(1); // Expecting 1 soft deleted mode of payment with name 'Mode A'
    }

    public function test_handles_empty_soft_deleted_mode_of_payment_list_gracefully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Assuming authentication is set up
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staffUser)->getJson(route('mop.archive.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertJson([]);
    }

    public function test_unauthenticated_user_cannot_access_archive_mode_of_payment_endpoint()
    {
        // Make a GET request to the endpoint without authentication
        $response = $this->getJson(route('mop.archive.index'));

        // Assert HTTP status code 401 Unauthorized
        $response->assertStatus(401);
    }
}
