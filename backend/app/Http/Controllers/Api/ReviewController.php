<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Tour;
use App\Models\Activity;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class ReviewController extends Controller
{
    /**
     * @param Request $request
     * @param mixed $reviewableObject (Tour or Activity instance)
     * @param string $reviewableType (e.g., 'App\Models\Tour' or 'App\Models\Activity')
     * @return \Illuminate\Http\JsonResponse
     */
    protected function storeReview(Request $request, $reviewableObject, $reviewableType)
    {
        $validator = Validator::make($request->all(), [
            'rating' => 'required|integer|min:1|max:5',
            'review' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $existingReview = Review::where('user_id', Auth::id())
                                ->where('reviewable_id', $reviewableObject->id)
                                ->where('reviewable_type', $reviewableType)
                                ->first();

        if ($existingReview) {
            return response()->json([
                'message' => 'You have already submitted a review for this ' . strtolower(class_basename($reviewableType)) . '.',
                'duplicate_review' => true
            ], 409);
        }

        try {
            $review = new Review();
            $review->user_id = Auth::id();
            $review->rating = $request->input('rating');
            $review->review = $request->input('review');
            $reviewableObject->reviews()->save($review);
            return response()->json([
                'success' => true,
                'message' => 'Review submitted successfully!',
                'review' => $review->load('user'),
            ], 201);
        } catch (\Exception $e) {
            Log::error("Error submitting review for " . $reviewableType . ": " . $e->getMessage());
            return response()->json(['message' => 'Failed to submit review. Please try again.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $tourId
     * @return \Illuminate\Http\JsonResponse
     */
    public function storeTourReview(Request $request, $tourId)
    {
        if (!Auth::check()) {
            return response()->json([
                'message' => 'Unauthorized: Please log in to submit a review.',
                'requires_login' => true
            ], 401);
        }
        $tour = Tour::find($tourId);
        if (!$tour) {
            return response()->json(['message' => 'Tour not found.'], 404);
        }
        return $this->storeReview($request, $tour, Tour::class);
    }

    /**
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $activityId
     * @return \Illuminate\Http\JsonResponse
     */
    public function storeActivityReview(Request $request, $activityId)
    {
        // Pastikan user sudah login (middleware 'auth:sanctum' sudah menangani ini di route)
        if (!Auth::check()) {
            return response()->json([
                'message' => 'Unauthorized: Please log in to submit a review.',
                'requires_login' => true
            ], 401);
        }

        $activity = Activity::find($activityId);

        if (!$activity) {
            return response()->json(['message' => 'Activity not found.'], 404);
        }

        return $this->storeReview($request, $activity, Activity::class);
    }
}