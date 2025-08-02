<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PopularDestination;

class PopularDestinationController extends Controller
{
    public function index()
    {
        $destinations = PopularDestination::orderBy('created_at', 'asc')
            ->get()
            ->map(function ($destination) {
                return [
                    'id' => $destination->id,
                    'title' => $destination->title,
                    'description' => $destination->description,
                    'main_image' => $destination->main_image ? asset('storage/' . $destination->main_image) : null,
                ];
            });

        return response()->json($destinations);
    }
}
