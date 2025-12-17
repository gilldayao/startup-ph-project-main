<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CreateModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_creates_new_mode_of_payment_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request to create a new mode of payment
        $response = $this->actingAs($manager)->postJson(route('mop.store'), [
            'name' => 'New Mode of Payment',
        ]);

        // Assert HTTP status code 201 (Created)
        $response->assertStatus(201);

        // Assert that the response contains the created mode of payment data
        $response->assertJson([
            'name' => 'New Mode of Payment',
        ]);

        // Assert that the mode of payment was actually created in the database
        $this->assertDatabaseHas('mode_of_payments', [
            'name' => 'New Mode of Payment',
        ]);
    }

    public function test_requires_authentication_with_manager_role_to_create_new_mode_of_payment()
    {
        // Make a POST request to create a new mode of payment without authentication
        $response = $this->postJson(route('mop.store'), []);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_requires_manager_role_to_create_new_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Make a POST request to create a new mode of payment with a staff user authenticated
        $user = User::factory()->create(['role' => 'staff']);

        $response = $this->actingAs($user)->postJson(route('mop.store'), []);

        // Assert HTTP status code 403 (Forbidden) since only managers can create mode of payments
        $response->assertStatus(403);
    }

    public function test_validates_required_fields_when_creating_new_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a POST request with missing required fields
        $response = $this->actingAs($manager)->postJson(route('mop.store'), []);

        // Assert HTTP status code 422 (Unprocessable Entity)
        $response->assertStatus(422);

        // Assert that the response contains validation errors for required fields
        $response->assertJsonValidationErrors(['name']);
    }
}
