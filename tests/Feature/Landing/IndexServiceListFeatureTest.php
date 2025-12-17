<?php

namespace Tests\Feature\Landing;

use App\Models\Category;
use App\Models\Item;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class IndexServiceListFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_service_list_with_services()
    {
        // Create sample categories with items
        $categoryA = Category::factory()->create(['name' => 'Category A']);
        $categoryB = Category::factory()->create(['name' => 'Category B']);

        $itemA1 = Item::factory()->create([
            'category_id' => $categoryA->id,
            'name' => 'Item A1',
            'description' => 'Description for Item A1',
            'image' => 'item_a1.jpg',
            'status' => 'active',
        ]);

        $itemA2 = Item::factory()->create([
            'category_id' => $categoryA->id,
            'name' => 'Item A2',
            'description' => 'Description for Item A2',
            'image' => 'item_a2.jpg',
            'status' => 'active',
        ]);

        $itemB1 = Item::factory()->create([
            'category_id' => $categoryB->id,
            'name' => 'Item B1',
            'description' => 'Description for Item B1',
            'image' => 'item_b1.jpg',
            'status' => 'active',
        ]);

        // Make a GET request to the endpoint
        $response = $this->getJson(route('service.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // If there are services available, assert the JSON structure
        if (count($response->json()) > 0) {
            $response->assertJsonStructure([
                '*' => [
                    'category',
                    'services' => [
                        '*' => [
                            'title',
                            'description',
                            'image',
                        ],
                    ],
                ],
            ]);
        }
    }

    public function test_index_service_list_with_no_services()
    {
        // Make a GET request to the endpoint when there are no services
        $response = $this->getJson(route('service.index'));

        // Assert HTTP status code 200
        $response->assertStatus(200);

        // Assert that the response contains an empty array
        $response->assertExactJson([]);
    }
}
