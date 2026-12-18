<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Page extends Model
{
    /**
     * Get all sections belonging to this page.
     */
    public function sections(): HasMany
    {
        return $this->hasMany(PageSection::class);
    }
}
