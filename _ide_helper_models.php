<?php

// @formatter:off
// phpcs:ignoreFile
/**
 * A helper file for your Eloquent Models
 * Copy the phpDocs from this file to the correct Model,
 * And remove them from this file, to prevent double declarations.
 *
 * @author Barry vd. Heuvel <barryvdh@gmail.com>
 */

namespace App\Models{
    /**
     * App\Models\Address
     *
     * @property int $id
     * @property int $client_id
     * @property string $street
     * @property string $barangay
     * @property string $city
     * @property string $province
     * @property string $region
     * @property string $zip
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property-read \App\Models\Client $client
     *
     * @method static \Database\Factories\AddressFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|Address newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Address newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Address query()
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereBarangay($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereCity($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereClientId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereProvince($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereRegion($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereStreet($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Address whereZip($value)
     */
    class Address extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\Category
     *
     * @property int $id
     * @property string $name
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Item> $items
     * @property-read int|null $items_count
     *
     * @method static \Database\Factories\CategoryFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|Category filtered($request)
     * @method static \Illuminate\Database\Eloquent\Builder|Category newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Category newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Category onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Category query()
     * @method static \Illuminate\Database\Eloquent\Builder|Category whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Category whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Category whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Category whereName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Category whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Category withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Category withoutTrashed()
     */
    class Category extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\Client
     *
     * @property int $id
     * @property string $first_name
     * @property string|null $middle_name
     * @property string|null $last_name
     * @property string $contact_number
     * @property string $email
     * @property string $notes
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property-read \App\Models\Address|null $address
     * @property-read string $first_and_last_name
     * @property-read mixed $full_address
     * @property-read string $full_name
     * @property-read string $full_name_with_initial
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
     * @property-read int|null $transactions_count
     *
     * @method static \Database\Factories\ClientFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|Client filtered($request)
     * @method static \Illuminate\Database\Eloquent\Builder|Client newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Client newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Client onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Client query()
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereContactNumber($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereEmail($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereFirstName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereLastName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereMiddleName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereNotes($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Client withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Client withoutTrashed()
     */
    class Client extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\Item
     *
     * @property int $id
     * @property int $category_id
     * @property string $subcategory
     * @property string $name
     * @property string $status
     * @property mixed|null $image
     * @property float $price
     * @property string|null $description
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property-read \App\Models\Category $category
     * @property-read mixed $category_name
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Order> $orders
     * @property-read int|null $orders_count
     *
     * @method static \Database\Factories\ItemFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|Item filtered($request)
     * @method static \Illuminate\Database\Eloquent\Builder|Item newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Item newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Item onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Item query()
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereCategoryId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereDescription($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereImage($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item wherePrice($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereStatus($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereSubcategory($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Item withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Item withoutTrashed()
     */
    class Item extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\ModeOfPayment
     *
     * @property int $id
     * @property string $name
     * @property string|null $image
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
     * @property-read int|null $transactions_count
     *
     * @method static \Database\Factories\ModeOfPaymentFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment filtered($request)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment query()
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment whereImage($value)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment whereName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|ModeOfPayment withoutTrashed()
     */
    class ModeOfPayment extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\Order
     *
     * @property int $id
     * @property int $transaction_id
     * @property int $item_id
     * @property float $payment
     * @property int $item_count
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property-read \App\Models\Item $item
     * @property-read \App\Models\Transaction $transaction
     *
     * @method static \Database\Factories\OrderFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|Order newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Order newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Order onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Order query()
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereItemCount($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereItemId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order wherePayment($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereTransactionId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Order withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Order withoutTrashed()
     */
    class Order extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\Transaction
     *
     * @property int $id
     * @property int $user_id
     * @property int $client_id
     * @property int $mode_of_payment_id
     * @property string|null $slug
     * @property string|null $ref_number
     * @property string $status
     * @property string|null $notes
     * @property float|null $discount
     * @property float|null $total
     * @property \Illuminate\Support\Carbon $date_time
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \Spatie\Activitylog\Models\Activity> $activities
     * @property-read int|null $activities_count
     * @property-read \App\Models\Client $client
     * @property-read \App\Models\ModeOfPayment $modeOfPayment
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Order> $orders
     * @property-read int|null $orders_count
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\TransactionAssignment> $transactionAssignment
     * @property-read int|null $transaction_assignment_count
     * @property-read \App\Models\User $user
     *
     * @method static \Database\Factories\TransactionFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction filtered($request)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction query()
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereClientId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereDateTime($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereDiscount($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereModeOfPaymentId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereNotes($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereRefNumber($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereSlug($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereStatus($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereTotal($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction whereUserId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|Transaction withoutTrashed()
     */
    class Transaction extends \Eloquent
    {
    }
}

namespace App\Models{
    /**
     * App\Models\TransactionAssignment
     *
     * @property int $id
     * @property int $transaction_id
     * @property int $user_id
     * @property \Illuminate\Support\Carbon|null $created_at
     * @property \Illuminate\Support\Carbon|null $updated_at
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property-read \App\Models\Transaction $transaction
     * @property-read \App\Models\User $user
     *
     * @method static \Database\Factories\TransactionAssignmentFactory factory($count = null, $state = [])
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment newModelQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment newQuery()
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment query()
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment whereCreatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment whereId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment whereTransactionId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment whereUpdatedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment whereUserId($value)
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|TransactionAssignment withoutTrashed()
     */
    class TransactionAssignment extends \Eloquent
    {
    }
}

namespace App\Models{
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
     *
     * @property string $first_name
     * @property string|null $middle_name
     * @property string $last_name
     * @property mixed|null $image
     * @property string $role
     * @property string $contact_number
     * @property string|null $bio
     * @property \Illuminate\Support\Carbon|null $deleted_at
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \Spatie\Activitylog\Models\Activity> $activities
     * @property-read int|null $activities_count
     * @property-read string $first_and_last_name
     * @property-read string $full_name
     * @property-read string $full_name_with_initial
     * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
     * @property-read int|null $transactions_count
     *
     * @method static \Illuminate\Database\Eloquent\Builder|User filtered($request)
     * @method static \Illuminate\Database\Eloquent\Builder|User onlyTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|User whereBio($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereContactNumber($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereDeletedAt($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereFirstName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereImage($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereLastName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereMiddleName($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User whereRole($value)
     * @method static \Illuminate\Database\Eloquent\Builder|User withTrashed()
     * @method static \Illuminate\Database\Eloquent\Builder|User withoutTrashed()
     */
    class User extends \Eloquent
    {
    }
}
