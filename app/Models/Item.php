<?php

namespace App\Models;

use App\Casts\Image;
use App\Services\Filters\ItemCategoryFilter;
use App\Services\Filters\NameFilter;
use App\Services\Filters\StatusFilter;
use App\Services\Filters\SubcategoryFilter;
use App\Traits\ClearsResponseCache;
use App\Traits\Filterable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Item extends Model
{
    use ClearsResponseCache, Filterable, HasFactory, LogsActivity, SoftDeletes;

    public static $filters = [
        NameFilter::class,
        ItemCategoryFilter::class,
        SubcategoryFilter::class,
        StatusFilter::class,
    ];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'category_id',
        'subcategory',
        'name',
        'status',
        'image',
        'price',
        'description',
        'archived_reason',
    ];

    protected $casts = [
        'image' => Image::class,
    ];

    protected $appends = ['category_name'];

    public function category()
    {
        return $this->belongsTo(Category::class)->withTrashed();
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function getCategoryNameAttribute()
    {
        return $this->category ? $this->category->name : null;
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['subcategory', 'name', 'status', 'price', 'image', 'description'])
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn (string $eventName) => ucfirst($eventName).' Service')
            ->useLogName('service')
            ->dontLogIfAttributesChangedOnly([''])
            ->dontSubmitEmptyLogs();
    }
}
