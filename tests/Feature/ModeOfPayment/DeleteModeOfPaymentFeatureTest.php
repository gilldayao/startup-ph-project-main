<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_deletes_mode_of_payment_successfully()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user
        $manager = User::factory()->create(['role' => 'manager']);

        // Create a mode of payment to delete
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a DELETE request to delete the mode of payment as a manager
        $response = $this->actingAs($manager)->deleteJson(route('mop.destroy', $modeOfPayment->id),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Ensure the mode of payment is no longer in the database
        $this->assertSoftDeleted('mode_of_payments', ['id' => $modeOfPayment->id]);
    }

    public function test_requires_authentication_to_delete_mode_of_payment()
    {
        // Create a mode of payment to delete
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a DELETE request to delete the mode of payment without authentication
        $response = $this->deleteJson(route('mop.destroy', $modeOfPayment->id),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the mode of payment still exists in the database
        $this->assertDatabaseHas('mode_of_payments', ['id' => $modeOfPayment->id]);
    }

    public function test_unauthenticated_user_cannot_delete_mode_of_payment()
    {
        // Create a mode of payment to delete
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Make a DELETE request to delete the mode of payment without authentication
        $response = $this->deleteJson(route('mop.destroy', $modeOfPayment->id),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);

        // Ensure the mode of payment still exists in the database
        $this->assertDatabaseHas('mode_of_payments', ['id' => $modeOfPayment->id]);
    }

    public function test_requires_manager_role_to_delete_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $user */
        // Make a DELETE request to delete the mode of payment without manager role
        $user = User::factory()->create(['role' => 'staff']);

        // Create a mode of payment to delete
        $modeOfPayment = ModeOfPayment::factory()->create();

        $response = $this->actingAs($user)->deleteJson(route('mop.destroy', $modeOfPayment->id),
            [
                'archived_reason' => fake()->sentence(),
            ]);

        // Assert HTTP status code 403 (Forbidden) since only managers can delete mode of payments
        $response->assertStatus(403);

        // Ensure the mode of payment still exists in the database
        $this->assertDatabaseHas('mode_of_payments', ['id' => $modeOfPayment->id]);
    }
}
