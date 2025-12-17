<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_update_mode_of_payment_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $managerUser */
        // Create a manager user (assuming authentication is set up)
        $managerUser = User::factory()->create(['role' => 'manager']);

        // Create a mode of payment to update
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a PUT request to update the mode of payment
        $response = $this->actingAs($managerUser)->putJson(route('mop.update', $modeOfPayment->id), [
            'name' => 'Updated Mode of Payment Name',
        ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the mode of payment was updated in the database
        $this->assertDatabaseHas('mode_of_payments', [
            'id' => $modeOfPayment->id,
            'name' => 'Updated Mode of Payment Name',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_update_mode_of_payment()
    {
        // Create a mode of payment to update
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a PUT request to update the mode of payment without authentication
        $response = $this->putJson(route('mop.update', $modeOfPayment->id), ['name' => 'Updated Mode of Payment Name']);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_requires_manager_role_to_update_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Create a staff user (assuming authentication is set up)
        $user = User::factory()->create(['role' => 'staff']);

        // Create a mode of payment to update
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a PUT request to update the mode of payment with a non-manager user
        $response = $this->actingAs($user)->putJson(route('mop.update', $modeOfPayment->id), ['name' => 'Updated Mode of Payment Name']);

        // Assert HTTP status code 403 (Forbidden) since only managers can update mode of payments
        $response->assertStatus(403);
    }

    public function test_validates_required_fields_when_updating_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a mode of payment to update
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a PUT request with missing required fields
        $response = $this->actingAs($manager)->putJson(route('mop.update', $modeOfPayment->id), []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['name']);
    }
}
