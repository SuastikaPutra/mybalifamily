<?php

namespace App\Providers;

use App\Models\Review;
use App\Observers\ReviewObserver;
use Illuminate\Support\ServiceProvider;
use Illuminate\Auth\Notifications\VerifyEmail; // Penting: import ini
use Illuminate\Support\Facades\URL; // Penting: import ini
use Illuminate\Support\Facades\Log;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        VerifyEmail::createUrlUsing(function ($notifiable) {
            if (!$notifiable || !method_exists($notifiable, 'getKey')) {
                Log::error('❌ $notifiable null or invalid in createUrlUsing');
                return url('/invalid-verification-link');
            }

            Log::info('halo');
            $frontendUrl = env('FRONTEND_URL');
            $frontendVerifyRoute = env('FRONTEND_EMAIL_VERIFY_ROUTE', '/verify-email');

            $signedUrl = URL::temporarySignedRoute(
                'verification.verify',
                now()->addMinutes(config('auth.verification.expire', 60)),
                [
                    'id' => $notifiable->getKey(),
                    'hash' => sha1($notifiable->getEmailForVerification()),
                ]
            );

            $parsedUrl = parse_url($signedUrl);
            parse_str($parsedUrl['query'] ?? '', $queryParams);

            return "{$frontendUrl}{$frontendVerifyRoute}/{$notifiable->getKey()}/" . sha1($notifiable->getEmailForVerification()) .
                "?expires={$queryParams['expires']}&signature={$queryParams['signature']}";
        });
    }
}
