<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Activity;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $activities = Activity::select(
                'id',
                'title',
                'slug',
                'description',
                'main_image',
                'location_name',
                'price',
            )
            ->orderBy('created_at', 'desc')->get(); 

        $formattedActivities = $activities->map(function ($activity) {
            $allRatings = $activity->reviews->pluck('rating');
            $averageRating = $allRatings->isNotEmpty() ? $allRatings->avg() : 0;
            $reviewsCount = $activity->reviews->count();
            return [
                'id' => $activity->id,
                'title' => $activity->title,
                'slug' => $activity->slug,
                'description' => Str::limit(strip_tags($activity->description), 100),
                'main_image' => $activity->main_image ? asset('storage/' . $activity->main_image) : null,
                'location_name' => $activity->location_name,
                'price' => $activity->price,
                'average_rating' => (float) number_format($averageRating, 1),
                'reviews_count' => (int) $reviewsCount,
            ];
        });

        return response()->json([
            'data' => $formattedActivities,
        ]);
    }

    public function show($slug)
    {
        $activity = Activity::where('slug', $slug)
            ->with(['reviews' => function ($query) {
                $query->orderBy('created_at', 'desc'); 
            }, 'reviews.user'])
            ->firstOrFail();
        $allRatings = $activity->reviews->pluck('rating');
        $averageRating = $allRatings->isNotEmpty() ? $allRatings->avg() : 0;
        $reviewsCount = $activity->reviews->count();
        $galleryImages = collect($activity->gallery)->map(function ($path) {
            return asset('storage/' . $path);
        })->toArray();

        return response()->json([
            'id' => $activity->id,
            'title' => $activity->title,
            'slug' => $activity->slug,
            'description' => $activity->description,
            'main_image' => $activity->main_image ? asset('storage/' . $activity->main_image) : null,
            'location_name' => $activity->location_name,
            'location_url' => $activity->location_url,
            'price' => (float) $activity->price,
            'duration' => $activity->duration,
            'meeting_point' => $activity->meeting_point,
            'includes' => $tour->includes ?? [],
            'excludes' => $tour->excludes ?? [],
            'important_information' => $activity->important_information,
            'what_to_bring' => $activity->what_to_bring,
            'not_suitable_for' => $activity->not_suitable_for,
            'not_allowed' => $activity->not_allowed,
            'gallery' => $galleryImages,
            'average_rating' => (float) number_format($averageRating, 1),
            'reviews_count' => (int) $reviewsCount,
            'reviews' => $activity->reviews->map(function ($review) {
                return [
                    'id' => $review->id,
                    'user_name' => $review->user ? $review->user->name : 'Anonymous',
                    'rating' => (int) $review->rating,
                    'review' => $review->review,
                    'created_at' => $review->created_at->diffForHumans(), 
                ];
            }),
        ]);
    }
}