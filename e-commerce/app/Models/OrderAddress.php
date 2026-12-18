<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderAddress extends Model
{
    /**
     * Get the order associated with this address.
     */
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
}
