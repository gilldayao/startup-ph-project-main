<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShowModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_show_existing_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a mode of payment to be shown
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a GET request to show the mode of payment
        $response = $this->actingAs($staffUser)->getJson(route('mop.show', $modeOfPayment));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the response contains the mode of payment data
        $response->assertJson($modeOfPayment->toArray());
    }

    public function test_show_non_existing_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Try to show a non-existing mode of payment
        $response = $this->actingAs($staffUser)->getJson(route('mop.show', 999));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }

    public function test_handle_soft_deleted_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a mode of payment to be shown
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Soft delete the mode of payment
        $modeOfPayment->delete();

        // Make a GET request to show the soft deleted mode of payment
        $response = $this->actingAs($staffUser)->getJson(route('mop.show', $modeOfPayment));

        // Assert HTTP status code 404 (Not Found)
        $response->assertStatus(404);
    }
}
