<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class Activity extends Model
{
    use SoftDeletes, HasFactory;

    protected $fillable = [
        'tour_package_id',
        'title',
        'slug',
        'description',
        'location_name',
        'location_url',
        'price',
        'duration',
        'meeting_point',
        'main_image',
        'gallery',
        'includes', 
        'excludes', 
        'important_information', 
        'what_to_bring', 
        'not_suitable_for', 
        'not_allowed', 
    ];

    protected $casts = [
        'price' => 'integer',
        'gallery' => 'array',
        'includes' => 'array',
        'excludes' => 'array',
        'important_information' => 'array',
        'what_to_bring' => 'array',
        'not_suitable_for' => 'array',
        'not_allowed' => 'array',
    ];

    public function reviews(): MorphMany
    {
        return $this->morphMany(Review::class, 'reviewable');
    }
    
    protected static function boot()
    {
        parent::boot();

        static::creating(function (Activity $activity) {
            // Pastikan slug dibuat unik saat pertama kali dibuat
            if (empty($activity->slug) && !empty($activity->title)) {
                $activity->slug = static::generateUniqueSlug($activity->title);
            }
        });

        static::updating(function (Activity $activity) {
            // Regenerasi slug jika 'title' berubah DAN slug kosong/sama dengan slug title lama
            if ($activity->isDirty('title')) {
                $originalTitleSlug = Str::slug($activity->getOriginal('title') ?? '');

                if (empty($activity->slug) || $activity->slug === $originalTitleSlug) {
                    $activity->slug = static::generateUniqueSlug($activity->title, $activity->id);
                }
            }

            if ($activity->isDirty('main_image') && $activity->getOriginal('main_image')) {
                // Pastikan file lama ada sebelum mencoba menghapus
                if (Storage::disk('public')->exists($activity->getOriginal('main_image'))) {
                    Storage::disk('public')->delete($activity->getOriginal('main_image'));
                }
            }

            if ($activity->isDirty('gallery')) {
                $oldGallery = $activity->getOriginal('gallery') ?? [];
                $newGallery = $activity->gallery ?? [];

                $imagesToDelete = array_diff($oldGallery, $newGallery);

                foreach ($imagesToDelete as $path) {
                    if ($path && Storage::disk('public')->exists($path)) {
                        Storage::disk('public')->delete($path);
                    }
                }
            }
        });

        static::forceDeleting(function (Activity $activity) {
            // Hapus gambar 'main_image' fisik
            if ($activity->main_image) {
                if (Storage::disk('public')->exists($activity->main_image)) {
                    Storage::disk('public')->delete($activity->main_image);
                }
            }

            if (is_array($activity->gallery)) {
                foreach ($activity->gallery as $path) {
                    if ($path && Storage::disk('public')->exists($path)) {
                        Storage::disk('public')->delete($path);
                    }
                }
            }
        });
    }

    /**
     * Generate a unique slug for the given title.
     *
     * @param string $title
     * @param int|null $exceptId ID to exclude from unique check (for updates)
     * @return string
     */
    protected static function generateUniqueSlug(string $title, ?int $exceptId = null): string
    {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        // Query builder untuk memeriksa keunikan slug di tabel 'activities'
        $query = static::where('slug', $slug);

        // Jika ada ID yang dikecualikan (saat update), tambahkan ke query
        if ($exceptId) {
            $query->where('id', '!=', $exceptId);
        }

        // Jika slug sudah ada di database, tambahkan angka di belakangnya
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