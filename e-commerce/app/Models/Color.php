<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Color extends Model
{
    /**
     * Get all personalization settings associated with this color.
     */
    public function personalizationSettings(): BelongsToMany
    {
        return $this->belongsToMany(
            ProductPersonalizationSetting::class,
            'product_personalization_colors'
        );
    }
}
