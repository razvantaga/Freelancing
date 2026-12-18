<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PageSection extends Model
{
    /**
     * Get the page associated with this section.
     */
    public function page(): BelongsTo
    {
        return $this->belongsTo(Page::class);
    }
}
