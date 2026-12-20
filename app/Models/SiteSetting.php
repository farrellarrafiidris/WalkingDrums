<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    public $timestamps = false;

    protected $primaryKey = 'key';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'key',
        'value',
    ];

    /**
     * Return all site settings as an associative key => value array.
     *
     * @return array<string, string|null>
     */
    public static function getAllKeyValue(): array
    {
        return static::query()
            ->pluck('value', 'key')
            ->toArray();
    }
}
