<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use App\Casts\Image;
use App\Services\Filters\PersonNameFilter;
use App\Services\Filters\UserRoleFilter;
use App\Traits\ClearsResponseCache;
use App\Traits\Filterable;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

/**
 * App\Models\User
 *
 * @property int $id
 * @property string $name
 * @property string $email
 * @property \Illuminate\Support\Carbon|null $email_verified_at
 * @property mixed $password
 * @property string|null $remember_token
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read bool $must_verify_email
 * @property-read \Illuminate\Notifications\DatabaseNotificationCollection<int, \Illuminate\Notifications\DatabaseNotification> $notifications
 * @property-read int|null $notifications_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \Laravel\Sanctum\PersonalAccessToken> $tokens
 * @property-read int|null $tokens_count
 *
 * @method static \Database\Factories\UserFactory factory($count = null, $state = [])
 * @method static \Illuminate\Database\Eloquent\Builder|User newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|User newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|User query()
 * @method static \Illuminate\Database\Eloquent\Builder|User whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereEmailVerifiedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User wherePassword($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereRememberToken($value)
 * @method static \Illuminate\Database\Eloquent\Builder|User whereUpdatedAt($value)
 *
 * @mixin \Eloquent
 */
class User extends Authenticatable
{
    use ClearsResponseCache, Filterable, HasApiTokens, HasFactory, LogsActivity, Notifiable, SoftDeletes;

    public static $filters = [
        UserRoleFilter::class,
        PersonNameFilter::class,
    ];

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $guarded = [];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'image' => Image::class,
    ];

    /**
     * The attributes should append
     *
     * @var array<int, string>
     */
    protected $appends = [
        'must_verify_email',
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['first_name', 'middle_name', 'last_name', 'role'])
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn (string $eventName) => ucfirst($eventName).' Employee')
            ->useLogName('user')
            ->dontLogIfAttributesChangedOnly(['bio', 'image', 'contact_number', 'password'])
            ->dontSubmitEmptyLogs();
    }

    /**
     * Check if the user has administrator privileges.
     */
    public function isManager(): bool
    {
        return $this->role === 'manager';
    }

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

    /**
     * MustVerifyEmail attribute
     *
     * @return bool
     */
    public function getMustVerifyEmailAttribute()
    {
        return auth()->user() instanceof MustVerifyEmail;
    }

    /**
     * This implies that a user can have many transactions associated with it.
     */
    public function transactions()
    {
        return $this->belongsToMany(Transaction::class)->withTrashed();
    }
}
