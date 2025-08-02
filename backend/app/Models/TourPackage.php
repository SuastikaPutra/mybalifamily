<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TourPackage extends Model
{
    use SoftDeletes, HasFactory;

    protected $table = 'tour_packages';

    protected $fillable = ['name', 'image', 'description', 'slug'];

    public function tours()
    {
        return $this->hasMany(Tour::class, 'tour_package_id');
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function (TourPackage $package) {
            // Pastikan slug dibuat unik saat pertama kali dibuat
            if (empty($package->slug) && !empty($package->name)) {
                $package->slug = static::generateUniqueSlug($package->name);
            }
        });

        static::updating(function (TourPackage $package) {
            if ($package->isDirty('name')) {
                $originalNameSlug = Str::slug($package->getOriginal('name') ?? ''); // Slug dari nama lama

                if (empty($package->slug) || $package->slug === $originalNameSlug) {
                    $package->slug = static::generateUniqueSlug($package->name, $package->id);
                }
            }

            if ($package->isDirty('image') && $package->getOriginal('image')) {
                Storage::disk('public')->delete($package->getOriginal('image'));
            }
        });

        static::deleting(function (TourPackage $package) {
            $package->tours()->each(function ($tour) {
                $tour->delete();
            });
        });

        static::forceDeleting(function (TourPackage $package) {
            if ($package->image) {
                Storage::disk('public')->delete($package->image);
            }
        });
    }

    /**
     * Generate a unique slug for the given name.
     *
     * @param string $name
     * @param int|null $exceptId ID to exclude from unique check (for updates)
     * @return string
     */
    protected static function generateUniqueSlug(string $name, ?int $exceptId = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 1;

        $query = static::where('slug', $slug);

        if ($exceptId) {
            $query->where('id', '!=', $exceptId);
        }

        while ($query->exists()) {
            $slug = $baseSlug . '-' . $counter;
            $query = static::where('slug', $slug);
            if ($exceptId) {
                $query->where('id', '!=', $exceptId);
            }
            $counter++;
        }

        return $slug;
    }
}