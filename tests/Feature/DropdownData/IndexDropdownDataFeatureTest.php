<?php

namespace Tests\Feature\DropdownData;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexDropdownDataFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_correct_dropdown_data_structure()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create a manager user (assuming authentication is set up)
        $manager = User::factory()->create(['role' => 'manager']);

        // Make a GET request to access the activity log
        $response = $this->actingAs($manager)->getJson('/api/staff/dropdown-data');

        // Assert that the dropdown data is structured correctly
        $response->assertJsonStructure([
            'employeeData',
            'clientData',
            'mopData',
            'serviceData',
        ]);
    }
}
