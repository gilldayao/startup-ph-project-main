<?php

namespace Tests\Feature\Profile;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UpdateProfilePasswordFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_update_profile_password_with_valid_data()
    {
        // Create a user
        $user = User::factory()->create();
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        $staffUser = $user;

        // Set the user's old password
        $user->password = Hash::make('oldpassword123');
        $user->save();

        // Authenticate the user
        $this->actingAs($staffUser);

        // Make a PUT request to update the profile password
        $response = $this->putJson(route('profile.password.update', $user), [
            'old_password' => 'oldpassword123',
            'password' => 'newpassword123',
            'password_confirm' => 'newpassword123',
        ]);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the password was updated successfully
        $this->assertTrue(Hash::check('newpassword123', $user->fresh()->password));
    }

    public function test_old_password_must_match_current_password()
    {
        // Create a user
        $user = User::factory()->create();

        // Set the user's old password
        $user->password = Hash::make('oldpassword123');
        $user->save();

        // Make a PUT request with incorrect old password
        $response = $this->putJson(route('profile.password.update', $user), [
            'old_password' => 'incorrectoldpassword',
            'password' => 'newpassword123',
            'confirm_password' => 'newpassword123',
        ]);

        // Assert HTTP status code 422
        $response->assertStatus(401);

        // Assert that the password was not updated
        $this->assertTrue(Hash::check('oldpassword123', $user->fresh()->password));
    }

    public function test_unauthenticated_user_cannot_update_profile_password()
    {
        // Create a user
        $user = User::factory()->create();

        // Make a PUT request without authentication
        $response = $this->putJson(route('profile.password.update', $user), [
            'old_password' => 'oldpassword123',
            'password' => 'newpassword123',
            'confirm_password' => 'newpassword123',
        ]);

        // Assert HTTP status code 401
        $response->assertStatus(401);
    }
}
