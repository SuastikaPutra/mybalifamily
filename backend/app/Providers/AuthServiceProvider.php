<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Auth\Notifications\VerifyEmail; // Penting: import ini
use Illuminate\Support\Facades\URL; // Penting: import ini
use Carbon\Carbon; // Penting: import ini
use Illuminate\Support\Facades\Gate; // Biasanya sudah ada
use Illuminate\Support\Facades\Log;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The model to policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        // 'App\Models\Model' => 'App\Policies\ModelPolicy', // Contoh
    ];

    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        // VerifyEmail::createUrlUsing(function ($notifiable) {
        //     if (!$notifiable || !method_exists($notifiable, 'getKey')) {
        //         Log::error('❌ $notifiable null or invalid in createUrlUsing');
        //         return url('/invalid-verification-link');
        //     }
        
        //     Log::info('halo');
        //     $frontendUrl = env('FRONTEND_URL');
        //     $frontendVerifyRoute = env('FRONTEND_EMAIL_VERIFY_ROUTE', '/verify-email');
        
        //     $signedUrl = URL::temporarySignedRoute(
        //         'verification.verify',
        //         now()->addMinutes(config('auth.verification.expire', 60)),
        //         [
        //             'id' => $notifiable->getKey(),
        //             'hash' => sha1($notifiable->getEmailForVerification()),
        //         ]
        //     );
        
        //     // Ekstrak query
        //     $parsedUrl = parse_url($signedUrl);
        //     parse_str($parsedUrl['query'] ?? '', $queryParams);
        
        //     return "{$frontendUrl}{$frontendVerifyRoute}/{$notifiable->getKey()}/" . sha1($notifiable->getEmailForVerification()) .
        //         "?expires={$queryParams['expires']}&signature={$queryParams['signature']}";
        // });  
    }
}