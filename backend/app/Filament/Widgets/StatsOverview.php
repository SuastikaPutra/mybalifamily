<?php

namespace App\Filament\Widgets;

use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use App\Models\Tour;
use App\Models\Activity;
use App\Models\User;
use App\Models\Review;

class StatsOverview extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        return [
            Stat::make('Total Tours', Tour::count())
                ->description('Total registered tours')
                ->descriptionIcon('heroicon-m-globe-americas')
                ->color('info'),

            Stat::make('Total Activities', Activity::count())
                ->description('Total registered activities')
                ->descriptionIcon('heroicon-m-puzzle-piece')
                ->color('success'),

            Stat::make('Total Users', User::count())
                ->description('Total registered users')
                ->descriptionIcon('heroicon-m-user-group')
                ->color('warning'),

            Stat::make('Total Reviews', Review::count())
                ->description('Total website reviews')
                ->descriptionIcon('heroicon-m-chat-bubble-left-right')
                ->color('danger'),
        ];
    }
}