<?php

namespace Tests\Feature\Auth;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_new_users_can_register(): void
    {
        $response = $this->post('/api/register', [
            'first_name' => 'Juan',
            'middle_name' => 'Pedro',
            'last_name' => 'Miguel',
            'role' => 'staff',
            'contact_number' => '091231267575673',
            'email' => 'test@example.com',
            'password' => 'password',
            'bio' => 'kjahsdhashdahsd',
            'password_confirmation' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertNoContent();
    }
}
