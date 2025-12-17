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

class IndexDashboardGraphFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_dashboard_graph_route()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $manager */
        // Create sample data using factories
        $manager = User::factory()->create(['role' => 'manager']);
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

        // Make a GET request to the dashboard graph index route
        $response = $this->actingAs($manager)->getJson(route('dashboard.manager.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert the structure of the JSON response
        $response->assertJsonStructure([
            'income',
            'income_service',
            'income_mop',
            'recent_transactions',
            'service_list',
            'mop_list',
        ]);
    }
}
