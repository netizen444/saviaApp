<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Group extends Model
{
    /** @use HasFactory<\Database\Factories\GroupFactory> */
    use HasFactory;

    protected $fillable = [
        'teacher_id',
        'name',
        'subject',
        'description',
        'code',
        'start_date',
        'end_date',
        'status'
    ];

    // Laravel actualizará automáticamente created_at y updated_at
    public $timestamps = true;

    public function teacher()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function students()
    {
        return $this->belongsToMany(User::class, 'group_user', 'group_id', 'user_id');
    }

    // Event to generate unique code on creation

        protected static function booted()
    {
        static::creating(function ($group) {
            $group->code = self::generateUniqueCode();
        });
    }

    protected static function generateUniqueCode()
    {
        do {
            // prefijo opcional (ORZ-) + 5 caracteres aleatorios
            $code = 'ORZ-' . strtoupper(Str::random(5));
        } while (self::where('code', $code)->exists());

        return $code;
    }
}
