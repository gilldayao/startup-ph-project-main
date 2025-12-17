<?php

namespace App\Models;

use App\Traits\ClearsResponseCache;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Address extends Model
{
    use ClearsResponseCache, HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'street',
        'barangay',
        'city',
        'client_id',
    ];

    public function client()
    {
        return $this->belongsTo(Client::class)->withTrashed();
    }
}
