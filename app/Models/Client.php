<?php

namespace App\Models;

use App\Services\Filters\MyClientsFilter;
use App\Services\Filters\PersonNameFilter;
use App\Traits\ClearsResponseCache;
use App\Traits\Filterable;
use Dyrynda\Database\Support\CascadeSoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Client extends Model
{
    use CascadeSoftDeletes, ClearsResponseCache, Filterable, HasFactory, LogsActivity, SoftDeletes;

    public static $filters = [
        PersonNameFilter::class,
        MyClientsFilter::class,
    ];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $guarded = [];

    protected $appends = ['full_address'];

    protected $with = ['address'];

    /**
     * The entries that cascade on transaction softDelete
     *
     * @var array
     */
    protected $cascadeDeletes = ['address'];

    /**
     * Get the full name attribute by concatenating first_name, middle_name, and last_name.
     *
     * @return string
     */
    public function getFullNameAttribute()
    {
        return $this->first_name.' '.$this->middle_name.' '.$this->last_name;
    }

    /**
     * Get the full name attribute by concatenating first_name, middle initial, and last_name.
     *
     * @return string
     */
    public function getFullNameWithInitialAttribute()
    {
        $middleInitial = ! empty($this->middle_name) ? strtoupper(substr($this->middle_name, 0, 1)).'. ' : '';

        return $this->first_name.' '.$middleInitial.$this->last_name;
    }

    /**
     * Get the first name and last name attribute.
     *
     * @return string
     */
    public function getFirstAndLastNameAttribute()
    {
        return $this->first_name.' '.$this->last_name;
    }

    public function getFullAddressAttribute()
    {
        if ($this->address) {
            return "{$this->address->street}, {$this->address->barangay}, {$this->address->city}";
        }

        return null;
    }

    /**
     * This implies that a client can have many transactions associated with it.
     */
    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    /**
     * This implies that a client can have one address associated with it.
     */
    public function address()
    {
        return $this->hasOne(Address::class);
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['first_name', 'middle_name', 'last_name', 'contact_number', 'email'])
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn (string $eventName) => ucfirst($eventName).' Client')
            ->useLogName('client')
            ->dontLogIfAttributesChangedOnly(['notes'])
            ->dontSubmitEmptyLogs();
    }
}
