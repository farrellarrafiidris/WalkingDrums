<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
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
            'venue_capacity_seated' => 'integer',
            'venue_capacity_standing' => 'integer',
        ];
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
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

    public function isOpenNow(?Carbon $now = null): bool
    {
        $now = ($now ?? Carbon::now('Asia/Jakarta'))->copy()->timezone('Asia/Jakarta');
        $isWeekend = $now->isWeekend();

        $openStr = $isWeekend ? $this->open_time_weekend : $this->open_time_weekday;
        $closeStr = $isWeekend ? $this->close_time_weekend : $this->close_time_weekday;

        if (! $openStr || ! $closeStr) {
            return false;
        }

        $open = Carbon::createFromFormat('Y-m-d H:i', $now->format('Y-m-d').' '.substr($openStr, 0, 5), 'Asia/Jakarta');
        $close = Carbon::createFromFormat('Y-m-d H:i', $now->format('Y-m-d').' '.substr($closeStr, 0, 5), 'Asia/Jakarta');

        // Handle past-midnight closing hours (e.g. 07:00 - 01:00)
        if ($close->lessThanOrEqualTo($open)) {
            $close->addDay();
        }

        return $now->between($open, $close);
    }

    public function formatTimeRange(?string $open, ?string $close): string
    {
        if (! $open || ! $close) {
            return '-';
        }

        $o = str_replace(':', '.', substr($open, 0, 5));
        $c = str_replace(':', '.', substr($close, 0, 5));

        return "{$o} – {$c} WIB";
    }

    public function todayHoursLabel(?Carbon $now = null): string
    {
        $now = ($now ?? Carbon::now('Asia/Jakarta'))->copy()->timezone('Asia/Jakarta');

        return $now->isWeekend()
            ? $this->formatTimeRange($this->open_time_weekend, $this->close_time_weekend)
            : $this->formatTimeRange($this->open_time_weekday, $this->close_time_weekday);
    }

    public function whatsappReservationUrl(): string
    {
        $number = preg_replace('/\D+/', '', (string) $this->whatsapp_number);
        $text = rawurlencode("Halo {$this->name}, saya ingin melakukan reservasi meja.");

        return "https://wa.me/{$number}?text={$text}";
    }

    public function whatsappEventUrl(): string
    {
        $number = preg_replace('/\D+/', '', (string) $this->whatsapp_number);
        $text = rawurlencode("Halo {$this->name}, saya ingin menanyakan ketersediaan dan paket event venue.");

        return "https://wa.me/{$number}?text={$text}";
    }

    public function toPublicArray(?Carbon $now = null): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'type' => $this->type,
            'address' => $this->address,
            'google_maps_url' => $this->google_maps_url,
            'whatsapp_number' => $this->whatsapp_number,
            'whatsapp_reservation_url' => $this->whatsappReservationUrl(),
            'whatsapp_event_url' => $this->whatsappEventUrl(),
            'is_open' => $this->isOpenNow($now),
            'today_hours' => $this->todayHoursLabel($now),
            'weekday_hours' => $this->formatTimeRange($this->open_time_weekday, $this->close_time_weekday),
            'weekend_hours' => $this->formatTimeRange($this->open_time_weekend, $this->close_time_weekend),
            'hero_image' => $this->hero_image,
            'venue_capacity_seated' => $this->venue_capacity_seated,
            'venue_capacity_standing' => $this->venue_capacity_standing,
            'venue_facilities' => $this->venue_facilities,
            'brochure_pdf_url' => $this->brochure_pdf_url,
        ];
    }
}
