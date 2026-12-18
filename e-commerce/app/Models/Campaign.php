<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Campaign extends Model
{
    /**
     * Get all statistics associated with this campaign.
     */
    public function stats(): HasMany
    {
        return $this->hasMany(CampaignStat::class);
    }
}
