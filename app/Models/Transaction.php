<?php

namespace App\Models;

use App\Services\Filters\TransactionNameFilter;
use App\Services\Filters\TransactionStatusFilter;
use App\Traits\ClearsResponseCache;
use App\Traits\Filterable;
use Dyrynda\Database\Support\CascadeSoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Transaction extends Model
{
    use CascadeSoftDeletes, ClearsResponseCache, Filterable, HasFactory, LogsActivity, SoftDeletes;

    public static $filters = [
        TransactionStatusFilter::class,
        TransactionNameFilter::class,
    ];

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'slug',
        'ref_number',
        'status',
        'notes',
        'additional',
        'discount',
        'client_id',
        'mode_of_payment_id',
        'total',
        'date_time',
        'archived_reason',
    ];

    /**
     * The entries that cascade on transaction softDelete
     *
     * @var array
     */
    protected $cascadeDeletes = ['orders'];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'date_time' => 'datetime',
    ];

    /**
     * Generates a slug before saving the transaction
     */
    protected static function booted()
    {
        static::creating(function ($transaction) {
            $transaction->slug = Str::random(20);
        });
    }

    /**
     * Define the attributes to be tracked and displayed in the activity log for transaction changes.
     */
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['client.first_name',
                'client.last_name', 'mode_of_payment.name', 'status', 'additional', 'discount', 'total', 'date_time'])
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn (string $eventName) => ucfirst($eventName).' Transaction')
            ->useLogName('transaction')
            ->dontLogIfAttributesChangedOnly(['slug', 'notes'])
            ->dontSubmitEmptyLogs();
    }

    /**
     * Get the user associated with the transaction.
     */
    public function users()
    {
        return $this->belongsToMany(User::class)
            ->withTrashed()
            ->withTimestamps();
    }

    /**p
     * Get the modes of payment associated with the transaction.
     */
    public function modeOfPayment()
    {
        return $this->belongsTo(ModeOfPayment::class, 'mode_of_payment_id')->withTrashed();
    }

    /**
     * Get the transaction assignments associated with the transaction.
     */
    public function transactionAssignment()
    {
        return $this->hasMany(TransactionAssignment::class);
    }

    /**
     * Get the orders associated with the transaction.
     */
    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    /**
     * Get the client associated with the transaction.
     */
    public function client()
    {
        return $this->belongsTo(Client::class)->withTrashed();
    }

    public function getRouteKeyName()
    {
        return 'slug';
    }
}
