<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Faq extends Model
{
    /**
     * Get the group associated with this FAQ.
     */
    public function group(): BelongsTo
    {
        return $this->belongsTo(FaqGroup::class, 'faq_group_id');
    }
}
