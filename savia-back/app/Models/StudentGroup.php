<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StudentGroup extends Model
{
    /** @use HasFactory<\Database\Factories\StudentGroupFactory> */
    use HasFactory;

    protected $fillable = [
        'student_id', 
        'group_id', 
        'joined_at', 
        'status'
    ];

    // Laravel actualizará automáticamente created_at y updated_at
    public $timestamps = true;

    public function student()
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function group()
    {
        return $this->belongsTo(Group::class);
    }
}
