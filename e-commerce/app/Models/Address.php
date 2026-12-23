<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Address extends Model
{
    protected $fillable = [
        'label',
        'first_name',
        'last_name',
        'address',
        'address2',
        'city',
        'postal_code',
        'country_code',
        'phone',
        'is_default',
    ];

    /**
     * The user who owns this address.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
