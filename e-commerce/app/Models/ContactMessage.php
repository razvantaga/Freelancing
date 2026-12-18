<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ContactMessage extends Model
{
    /**
     * Get the user associated with this contact message.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
