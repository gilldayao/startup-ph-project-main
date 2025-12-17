<?php

namespace Tests\Feature\ModeOfPayment;

use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateArchiveModeOfPaymentFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_update_archive_mode_of_payment_with_valid_data()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $managerUser */
        // Create a manager user (assuming authentication is set up)
        $managerUser = User::factory()->create(['role' => 'manager']);

        // Create a mode of payment to archive
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Soft delete the mode of payment
        $modeOfPayment->delete();

        // Make a PUT request to update the archive status of the mode of payment
        $response = $this->actingAs($managerUser)->putJson(route('mop.archive.destroy', $modeOfPayment->id));

        // Assert HTTP status code 200 (OK)
        $response->assertStatus(200);

        // Assert that the mode of payment was restored (unarchived)
        $this->assertNotNull($modeOfPayment->fresh());
    }

    public function test_requires_authentication_to_update_archive_mode_of_payment()
    {
        // Create a mode of payment to archive
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Soft delete the mode of payment
        $modeOfPayment->delete();

        // Make a PUT request to update the archive status of the mode of payment without authentication
        $response = $this->putJson(route('mop.archive.destroy', $modeOfPayment->id));

        // Assert HTTP status code 401 (Unauthorized)
        $response->assertStatus(401);
    }

    public function test_non_manager_users_cannot_update_archive_mode_of_payment()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create a staff user (assuming authentication is set up)
        $staffUser = User::factory()->create(['role' => 'staff']);

        // Create a mode of payment to archive
        $modeOfPayment = ModeOfPayment::factory()->create();

        // Soft delete the mode of payment
        $modeOfPayment->delete();

        // Make a PUT request to update the archive status of the mode of payment with a non-manager user
        $response = $this->actingAs($staffUser)->putJson(route('mop.archive.destroy', $modeOfPayment->id));

        // Assert HTTP status code 403 (Forbidden) since only managers can update archive status
        $response->assertStatus(403);
    }
}
