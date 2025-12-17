<?php

namespace App\Services;

use Error;
use Illuminate\Support\Facades\Http;

class PSGCApiService
{
    protected $baseUrl = 'https://psgc.gitlab.io/api/';

    public function fetchRegion(): \Illuminate\Support\Collection
    {
        $url = $this->baseUrl.'regions.json';

        return $this->fetchDataFromUrl($url);
    }

    public function fetchProvince(string $regionCode): \Illuminate\Support\Collection
    {
        $url = $this->baseUrl."regions/{$regionCode}/provinces.json";

        return $this->fetchDataFromUrl($url);
    }

    public function fetchCities(string $provinceCode): \Illuminate\Support\Collection
    {
        $url = $this->baseUrl."provinces/{$provinceCode}/cities-municipalities.json";

        return $this->fetchDataFromUrl($url);
    }

    public function fetchCitiesNCR(string $provinceCode): \Illuminate\Support\Collection
    {
        $url = $this->baseUrl."regions/{$provinceCode}/cities-municipalities.json";

        return $this->fetchDataFromUrl($url);
    }

    public function fetchBarangays(string $cityCode): \Illuminate\Support\Collection
    {
        $url = $this->baseUrl."cities-municipalities/{$cityCode}/barangays.json";

        return $this->fetchDataFromUrl($url);
    }

    protected function fetchDataFromUrl(string $url): \Illuminate\Support\Collection
    {
        $response = Http::withoutVerifying()->get($url);

        throw_if(! $response->ok(), Error::class, "Failed to fetch data from: $url");

        return collect($response->json());
    }
}
