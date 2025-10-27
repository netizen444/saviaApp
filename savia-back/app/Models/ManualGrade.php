<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ManualGrade extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'professor_id',
        'subject',
        'assessment_type',
        'grade',
        'comments',
    ];

    public function professor()
    {
        return $this->belongsTo(User::class, 'professor_id');
    }

    public function student()
    {
        return $this->belongsTo(User::class, 'student_id');
    }
}
