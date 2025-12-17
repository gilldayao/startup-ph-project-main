<?php

namespace App\Models;

use App\Services\Filters\NameFilter;
use App\Traits\ClearsResponseCache;
use App\Traits\Filterable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Category extends Model
{
    use ClearsResponseCache, Filterable, HasFactory, LogsActivity, SoftDeletes;

    public static $filters = [
        NameFilter::class,
    ];

    protected $guarded = [];

    public function items()
    {
        return $this->hasMany(Item::class)->withTrashed();
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['name'])
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn (string $eventName) => ucfirst($eventName).' Service Category')
            ->useLogName('service_category')
            ->dontSubmitEmptyLogs();
    }
}
