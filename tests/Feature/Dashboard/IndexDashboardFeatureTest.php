<?php

namespace Tests\Feature\Dashboard;

use App\Models\Category;
use App\Models\Client;
use App\Models\Item;
use App\Models\ModeOfPayment;
use App\Models\Order;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexDashboardFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_dashboard_route()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staffUser */
        // Create sample data using factories
        $staffUser = User::factory()->create(['role' => 'staff']);
        $clientsCount = 10;
        $transactionsCount = 20;
        $categoriesCount = 5;
        $itemsPerCategory = 3;
        $mopCount = 5;
        $ordersCount = 30;

        // Create clients
        Client::factory($clientsCount)->create();

        // Create Mode of Payments
        ModeOfPayment::factory($mopCount)->create();

        // Create transactions
        Transaction::factory($transactionsCount)->create();

        // Create categories with items
        Category::factory($categoriesCount)->create()->each(function ($category) use ($itemsPerCategory) {
            Item::factory($itemsPerCategory)->create(['category_id' => $category->id]);
        });

        // Create orders
        Order::factory($ordersCount)->create();

        // Authenticate as staff user and make a GET request to the dashboard index route
        $response = $this->actingAs($staffUser)->getJson(route('dashboard.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Get the data from the response
        $data = $response->json();

        // Assert the structure of the JSON response
        $response->assertJsonStructure([
            'daily_transactions',
            'weekly_transactions',
            'monthly_transactions',
            'top_service',
            'total_clients',
            'monthly_orders',
            'daily_income',
            'weekly_income',
            'monthly_income',
        ]);

        // Assert that the values of numeric fields are integers
        $this->assertIsInt($data['daily_transactions']);
        $this->assertIsInt($data['weekly_transactions']);
        $this->assertIsInt($data['monthly_transactions']);
        $this->assertIsInt($data['total_clients']);
        $this->assertIsInt($data['monthly_orders']);

        // Assert that the values of income fields are numeric
        $this->assertIsNumeric($data['daily_income']);
        $this->assertIsNumeric($data['weekly_income']);
        $this->assertIsNumeric($data['monthly_income']);

        // Assert that the top service field is a string
        $this->assertIsString($data['top_service']);

        // Assert that the total clients count is non-negative
        $this->assertGreaterThanOrEqual(0, $data['total_clients']);

        // Assert that the monthly orders count is non-negative
        $this->assertGreaterThanOrEqual(0, $data['monthly_orders']);
    }
}
