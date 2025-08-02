<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TourPackage;
use Illuminate\Support\Str;

class TourPackageController extends Controller
{
    public function index()
    {
        $tourPackages = TourPackage::orderBy('name', 'asc') // Urutkan berdasarkan nama
            ->get()
            ->map(function ($package) {
                return [
                    'id' => $package->id,
                    'name' => $package->name,
                    'slug' => $package->slug,
                    'image' => $package->image ? asset('storage/' . $package->image) : null,
                    'description' => Str::limit(strip_tags($package->description), 150),
                ];
            });
        return response()->json($tourPackages);
    }

    public function show($slug)
    {
        $tourPackage = TourPackage::where('slug', $slug)
            ->with(['tours' => function ($query) {
                $query->orderBy('created_at', 'desc')->with('reviews'); // Muat tours dan reviews-nya
            }])
            ->firstOrFail();
        return response()->json([
            'id' => $tourPackage->id,
            'name' => $tourPackage->name,
            'slug' => $tourPackage->slug,
            'description' => $tourPackage->description,
            'image' => $tourPackage->image ? asset('storage/' . $tourPackage->image) : null,
            'tours' => $tourPackage->tours->map(function ($tour) {
                return [
                    'id' => $tour->id,
                    'title' => $tour->title,
                    'slug' => $tour->slug,
                    'description' => Str::limit(strip_tags($tour->description), 100),
                    'main_image' => $tour->main_image ? asset('storage/' . $tour->main_image) : null,
                    'location_name' => $tour->location_name,
                    'price' => $tour->price,
                    'average_rating' => round($tour->reviews()->avg('rating'), 1) ?? 0.0,
                    'reviews_count' => $tour->reviews()->count(),
                ];
            }),
        ]);
    }
}
