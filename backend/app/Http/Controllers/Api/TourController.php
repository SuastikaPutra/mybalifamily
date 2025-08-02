<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Tour;
use Illuminate\Support\Str;

class TourController extends Controller
{
    public function show($slug)
    {
        $tour = Tour::where('slug', $slug)
                     ->with(['reviews.user'])
                     ->firstOrFail();

        $allRatings = $tour->reviews->pluck('rating');

        $averageRating = $allRatings->isNotEmpty() ? $allRatings->avg() : 0;

        $reviewsCount = $tour->reviews->count();

        $galleryImages = $tour->gallery ?? [];
        $formattedGallery = array_map(function($imagePath) {
            return Str::startsWith($imagePath, ['http://', 'https://']) ? $imagePath : asset('storage/' . $imagePath);
        }, $galleryImages);

        $itineraryData = $tour->itinerary ?? null;

        return response()->json([
            'id' => $tour->id,
            'title' => $tour->title,
            'slug' => $tour->slug,
            'description' => $tour->description,
            'main_image' => $tour->main_image ? asset('storage/' . $tour->main_image) : null,
            'gallery' => $formattedGallery,
            'location_name' => $tour->location_name,
            'location_url' => $tour->location_url,
            'price' => $tour->price,
            'duration' => $tour->duration,
            'meeting_point' => $tour->meeting_point,
            'includes' => $tour->includes ?? [],
            'excludes' => $tour->excludes ?? [],
            'important_information' => $tour->important_information ?? [],
            'what_to_bring' => $tour->what_to_bring ?? [],
            'not_suitable_for' => $tour->not_suitable_for ?? [],
            'not_allowed' => $tour->not_allowed ?? [],
            'itinerary' => $itineraryData,
            'average_rating' => (float) number_format($averageRating, 1), // Format ke 1 angka di belakang koma
            'reviews_count' => (int) $reviewsCount,
            'reviews' => $tour->reviews->map(function($review) {
                return [
                    'id' => $review->id,
                    'rating' => $review->rating,
                    'review' => $review->review,
                    'user_name' => $review->user->name ?? 'Guest', // Handle jika user terkait dihapus
                    'created_at' => $review->created_at->diffForHumans(),
                ];
            }),
        ]);
    }
}