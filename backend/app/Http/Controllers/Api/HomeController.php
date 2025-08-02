<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Activity;
use App\Models\PopularDestination;
use App\Models\TourPackage;
use Illuminate\Support\Str;

class HomeController extends Controller
{
    public function index()
    {
        $popularDestinations = PopularDestination::orderBy('created_at', 'asc') // Urutkan sesuai keinginan
            ->get()
            ->map(function ($destination) {
                return [
                    'id' => $destination->id,
                    'title' => $destination->title,
                    'description' => $destination->description,
                    'main_image' => $destination->main_image ? asset('storage/' . $destination->main_image) : null,
                ];
            });

        $latestActivities = Activity::orderBy('created_at', 'desc')
            ->limit(3)
            ->get()
            ->map(function ($activity) {
                $allRatings = $activity->reviews->pluck('rating');
                $averageRating = $allRatings->isNotEmpty() ? $allRatings->avg() : 0;
                $reviewsCount = $activity->reviews->count();
                return [
                    'id' => $activity->id,
                    'title' => $activity->title,
                    'slug' => $activity->slug,
                    'main_image' => $activity->main_image ? asset('storage/' . $activity->main_image) : null,
                    'location_name' => $activity->location_name,
                    'price' => $activity->price,
                    'average_rating' => (float) number_format($averageRating, 1),
                    'reviews_count' => (int) $reviewsCount,
                ];
            });

        $tourPackagesWithTours = TourPackage::orderBy('created_at', 'desc')
            ->with(['tours' => function ($query) {
                $query->orderBy('created_at', 'desc')->with('reviews');
            }])
            ->get()
            ->map(function ($package) {
                return [
                    'id' => $package->id,
                    'name' => $package->name,
                    'slug' => $package->slug,
                    'main_image' => $package->main_image ? asset('storage/' . $package->main_image) : null,
                    'tours' => $package->tours->map(function ($tour) {
                        $allRatings = $tour->reviews->pluck('rating');
                        $averageRating = $allRatings->isNotEmpty() ? $allRatings->avg() : 0;
                        $reviewsCount = $tour->reviews->count();
                        return [
                            'id' => $tour->id,
                            'title' => $tour->title,
                            'slug' => $tour->slug,
                            'main_image' => $tour->main_image ? asset('storage/' . $tour->main_image) : null,
                            'location_name' => $tour->location_name,
                            'price' => $tour->price,
                            'average_rating' => (float) number_format($averageRating, 1),
                            'reviews_count' => (int) $reviewsCount,
                        ];
                    })
                ];
            });

        return response()->json([
            'popular_destinations' => $popularDestinations,
            'latest_activities' => $latestActivities,
            'tour_packages_with_tours' => $tourPackagesWithTours,
        ]);
    }
}
