<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Tour extends Model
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
        'itinerary',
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
        'itinerary' => 'array',
        'includes' => 'array',
        'excludes' => 'array',
        'important_information' => 'array',
        'what_to_bring' => 'array',
        'not_suitable_for' => 'array',
        'not_allowed' => 'array',
    ];

    public function tourPackage()
    {
        return $this->belongsTo(TourPackage::class, 'tour_package_id');
    }

    public function reviews(): MorphMany
    {
        return $this->morphMany(Review::class, 'reviewable');
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function (Tour $tour) {
            // Pastikan slug dibuat unik saat pertama kali dibuat
            // Gunakan 'title' untuk slug tour
            if (empty($tour->slug) && !empty($tour->title)) {
                $tour->slug = static::generateUniqueSlug($tour->title);
            }
        });

        static::updating(function (Tour $tour) {
            // Regenerasi slug jika 'title' berubah DAN slug kosong/sama dengan slug nama lama
            if ($tour->isDirty('title')) {
                $originalTitleSlug = Str::slug($tour->getOriginal('title') ?? ''); // Slug dari title lama

                if (empty($tour->slug) || $tour->slug === $originalTitleSlug) {
                    $tour->slug = static::generateUniqueSlug($tour->title, $tour->id);
                }
            }

            if ($tour->isDirty('main_image') && $tour->getOriginal('main_image')) {
                Storage::disk('public')->delete($tour->getOriginal('main_image'));
            }

            if ($tour->isDirty('gallery')) {
                $oldGallery = $tour->getOriginal('gallery') ?? []; // Dapatkan array path gambar sebelum perubahan
                $newGallery = $tour->gallery ?? []; // Dapatkan array path gambar setelah perubahan

                // Cari gambar yang ada di galeri lama tapi tidak ada di galeri baru
                $imagesToDelete = array_diff($oldGallery, $newGallery);

                foreach ($imagesToDelete as $path) {
                    if ($path && Storage::disk('public')->exists($path)) {
                        Storage::disk('public')->delete($path);
                    }
                }
            }
        });

        static::forceDeleting(function (Tour $tour) {
            if ($tour->main_image) {
                Storage::disk('public')->delete($tour->main_image);
            }
            if (is_array($tour->gallery)) {
                foreach ($tour->gallery as $path) {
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
