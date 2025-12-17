<?php

namespace App\Models;

use App\Casts\Image;
use App\Services\Filters\NameFilter;
use App\Traits\ClearsResponseCache;
use App\Traits\Filterable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class ModeOfPayment extends Model
{
    use ClearsResponseCache, Filterable, HasFactory, LogsActivity, SoftDeletes;

    public static $filters = [
        NameFilter::class,
    ];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'image',
        'archived_reason',
    ];

    protected $casts = [
        'image' => Image::class,
    ];

    /**
     * Get the transactions associated with the mode of payment.
     */
    public function transactions()
    {
        return $this->hasMany(Transaction::class)->withTrashed();
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['name'])
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn (string $eventName) => ucfirst($eventName).' Mode of Payment')
            ->useLogName('mode_of_payment')
            ->dontLogIfAttributesChangedOnly(['image'])
            ->dontSubmitEmptyLogs();
    }
}
