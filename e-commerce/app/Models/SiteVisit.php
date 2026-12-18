<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SiteVisit extends Model
{
    /**
     * Get the authenticated user associated with this visit.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
