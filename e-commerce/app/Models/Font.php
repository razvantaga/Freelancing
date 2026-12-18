<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Font extends Model
{
    /**
     * Get all personalization settings using this font.
     */
    public function personalizationSettings(): BelongsToMany
    {
        return $this->belongsToMany(
            ProductPersonalizationSetting::class,
            'product_personalization_fonts'
        );
    }
}
