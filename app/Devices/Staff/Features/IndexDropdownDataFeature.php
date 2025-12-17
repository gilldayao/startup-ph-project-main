<?php

namespace App\Devices\Staff\Features;

use App\Domains\Helper\Jobs\PluckModelJob;
use App\Models\Category;
use App\Models\Client;
use App\Models\Item;
use App\Models\ModeOfPayment;
use App\Models\User;
use Illuminate\Http\Request;
use Vivid\Foundation\Feature;

class IndexDropdownDataFeature extends Feature
{
    public function handle(Request $request)
    {
        $employeeData = array_map(function ($employee) {
            if (isset($employee['first_and_last_name'])) {
                $employee['name'] = $employee['first_and_last_name'];
                unset($employee['first_and_last_name']);
            }

            return $employee;
        }, $this->run(PluckModelJob::class, ['className' => User::class, 'columns' => ['id', 'first_and_last_name']]));
        $clientData = array_map(function ($client) {
            if (isset($client['first_and_last_name'])) {
                $client['name'] = $client['first_and_last_name'];
                unset($client['first_and_last_name']);
            }

            return $client;
        }, $this->run(PluckModelJob::class, ['className' => Client::class, 'columns' => ['id', 'first_and_last_name']]));
        $serviceData = $this->run(PluckModelJob::class, ['className' => Item::class, 'columns' => ['name', 'id', 'category_name', 'price', 'status']]);
        $mopData = $this->run(PluckModelJob::class, ['className' => ModeOfPayment::class, 'columns' => ['name', 'id', 'image']]);
        $categoryData = $this->run(PluckModelJob::class, ['className' => Category::class, 'columns' => ['id', 'name']]);

        return [
            'employeeData' => $employeeData,
            'clientData' => $clientData,
            'serviceData' => $serviceData,
            'mopData' => $mopData,
            'categoryData' => $categoryData,
        ];
    }
}
