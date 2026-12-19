<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Branch extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'type',
        'address',
        'google_maps_url',
        'whatsapp_number',
        'open_time_weekday',
        'close_time_weekday',
        'open_time_weekend',
        'close_time_weekend',
        'hero_image',
        'venue_capacity_seated',
        'venue_capacity_standing',
        'venue_facilities',
        'brochure_pdf_url',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function branchMenus(): HasMany
    {
        return $this->hasMany(BranchMenu::class);
    }

    public function menus(): BelongsToMany
    {
        return $this->belongsToMany(Menu::class, 'branch_menus')
            ->withPivot(['id', 'custom_price', 'is_available']);
    }

    public function promos(): HasMany
    {
        return $this->hasMany(Promo::class);
    }

    public function clickLogs(): HasMany
    {
        return $this->hasMany(ClickLog::class);
    }
}
