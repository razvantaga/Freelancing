<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PaymentMethod extends Model
{
    /**
     * Get all payments made using this payment method.
     */
    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }
}
