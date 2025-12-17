<?php

namespace Tests\Feature\Order;

use App\Models\Category;
use App\Models\Client;
use App\Models\Item;
use App\Models\ModeOfPayment;
use App\Models\Order;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexOrderFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_a_list_of_orders_from_transaction()
    {
        /** @var \Illuminate\Contracts\Auth\Authenticatable $staff */
        $staff = User::factory()->create();

        // Create sample Transactions
        Client::factory(3)->create();
        ModeOfPayment::factory(3)->create();
        Category::factory()->create();
        Item::factory()->create();
        $transaction = Transaction::factory()->create();
        Order::factory(5)->create(['transaction_id' => $transaction->id]);

        // Make a GET request to the endpoint
        $response = $this->actingAs($staff)->getJson('/api/staff/order/'.$transaction->id);

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains the list of Transactions
        $response->assertJsonCount(5);

        // Assert that each transaction in the response has the expected fields
        $response->assertJsonStructure([
            '*' => [
                'id',
                'transaction_id',
                'item_id',
                'payment',
                'item_count',
                'created_at',
                'updated_at',
                'deleted_at',
            ],
        ]);
    }
}
