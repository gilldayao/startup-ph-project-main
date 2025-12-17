<?php

namespace App\Models;

use App\Traits\ClearsResponseCache;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Order extends Model
{
    use ClearsResponseCache, HasFactory, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'payment',
        'item_count',
        'transaction_id',
        'item_id',
        'archived_reason',
    ];

    /**
     * Get the transaction associated with the order.
     */
    public function transaction()
    {
        return $this->belongsTo(Transaction::class)->withTrashed();
    }

    /**
     * Get the item associated with the order.
     */
    public function item()
    {
        return $this->belongsTo(Item::class)->withTrashed();
    }
}
