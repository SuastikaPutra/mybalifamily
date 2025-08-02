<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage; // Penting untuk logika penghapusan file

class PopularDestination extends Model
{
    use SoftDeletes, HasFactory;

    protected $fillable = [
        'title',
        'description',
        'main_image',
    ];


    protected static function boot()
    {
        parent::boot();

        static::updating(function (PopularDestination $destination) {
            if ($destination->isDirty('main_image') && $destination->getOriginal('main_image')) {
                Storage::disk('public')->delete($destination->getOriginal('main_image'));
            }
        });

        static::forceDeleting(function (PopularDestination $destination) {
            if ($destination->main_image) {
                Storage::disk('public')->delete($destination->main_image);
            }
        });
    }
}