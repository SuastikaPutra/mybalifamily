<?php

namespace App\Filament\Resources;

use App\Filament\Resources\TourResource\Pages;
use App\Models\Tour;
use Filament\Forms;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Section;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class TourResource extends Resource
{
    protected static ?string $model = Tour::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    protected static ?string $modelLabel = 'Tour';
    protected static ?string $pluralModelLabel = 'Tours';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Section::make('Basic Tour Information')->schema([
                    Select::make('tour_package_id')
                        ->relationship('tourPackage', 'name')
                        ->required(),
                    TextInput::make('title')
                        ->required()
                        ->live(onBlur: true)
                        ->afterStateUpdated(function (string $operation, $state, Forms\Set $set) {
                            if ($operation === 'create') {
                                $set('slug', Str::slug($state));
                            }
                        }),
                    TextInput::make('slug')
                        ->required()
                        ->unique(ignoreRecord: true),
                    RichEditor::make('description')
                        ->nullable()
                        ->columnSpanFull(),
                ])->columns(2),

                Section::make('Pricing & Location Details')->schema([
                    TextInput::make('location_name')
                        ->label('Location Name')
                        ->nullable(),
                    TextInput::make('location_url')
                        ->label('Google Maps Location URL')
                        ->url()
                        ->prefix('https://')
                        ->helperText('Enter the Google Maps URL for this location, e.g.: https://maps.app.goo.gl/abcdefg')
                        ->nullable(),
                    TextInput::make('price')
                        ->numeric()
                        ->prefix('USD')
                        ->required(),
                    TextInput::make('duration')
                        ->nullable()
                        ->placeholder('Example: 3 Days 2 Nights, 8 Hours'),
                    TextInput::make('meeting_point')
                        ->label('Meeting Point')
                        ->nullable(),
                ])->columns(2),

                Section::make('Inclusions & Exclusions Information')->schema([
                    Repeater::make('includes')
                        ->label('What\'s Included')
                        ->schema([
                            Textarea::make('item')
                                ->label('Included Item')
                                ->required()
                                ->rows(2),
                        ])
                        ->itemLabel(fn(array $state): ?string => $state['item'] ?? null)
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Included Item'),

                    Repeater::make('excludes')
                        ->label('What\'s Excluded')
                        ->schema([
                            Textarea::make('item')
                                ->label('Excluded Item')
                                ->required()
                                ->rows(2),
                        ])
                        ->itemLabel(fn(array $state): ?string => $state['item'] ?? null)
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Excluded Item'),
                ])->columns(1),

                Section::make('Rules & Other Important Information')->schema([
                    Repeater::make('important_information')
                        ->label('Important Information & Must-Know Before You Go')
                        ->schema([
                            Textarea::make('item')
                                ->label('Information')
                                ->required()
                                ->rows(3),
                        ])
                        ->itemLabel(fn(array $state): ?string => Str::limit($state['item'] ?? '', 50))
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Important Information'),

                    Repeater::make('what_to_bring')
                        ->label('What to Bring')
                        ->schema([
                            TextInput::make('item')
                                ->label('Item to Bring')
                                ->required(),
                        ])
                        ->itemLabel(fn(array $state): ?string => $state['item'] ?? null)
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Item to Bring'),

                    Repeater::make('not_suitable_for')
                        ->label('Not Suitable For')
                        ->schema([
                            Textarea::make('item')
                                ->label('Unsuitability Criteria')
                                ->required()
                                ->rows(2),
                        ])
                        ->itemLabel(fn(array $state): ?string => Str::limit($state['item'] ?? '', 50))
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Criteria'),

                    Repeater::make('not_allowed')
                        ->label('Not Allowed')
                        ->schema([
                            Textarea::make('item')
                                ->label('Disallowed Rule')
                                ->required()
                                ->rows(2),
                        ])
                        ->itemLabel(fn(array $state): ?string => Str::limit($state['item'] ?? '', 50))
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Rule'),
                ])->columns(1),

                Section::make('Tour Images')->schema([
                    FileUpload::make('main_image')
                        ->label('Main Tour Image')
                        ->image()
                        ->disk('public')
                        ->directory('tour-main-images')
                        ->nullable(),
                    FileUpload::make('gallery')
                        ->label('Tour Gallery Images')
                        ->multiple()
                        ->image()
                        ->disk('public')
                        ->directory('tour-gallery-images')
                        ->reorderable()
                        ->appendFiles()
                        ->downloadable()
                        ->deletable(true)
                        ->nullable(),
                ])->columns(1),

                Section::make('Tour Itinerary')->schema([
                    Repeater::make('itinerary')
                        ->schema([
                            TextInput::make('time')
                                ->label('Time')
                                ->placeholder('Example: Day 1, 08:00 AM, Morning'),
                            Textarea::make('activity')
                                ->label('Activity')
                                ->required()
                                ->rows(3),
                        ])
                        ->defaultItems(1)
                        ->collapsible()
                        ->grid(2)
                        ->minItems(1)
                        ->nullable()
                        ->addActionLabel('Add Day/Activity'),
                ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('slug'),
                TextColumn::make('tourPackage.name')
                    ->label('Package')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('price')
                    ->money('USD')
                    ->sortable(),
                TextColumn::make('duration')
                    ->label('Duration'),
                TextColumn::make('location_name')
                    ->label('Location Name'),
                TextColumn::make('location_url')
                    ->label('Location URL')
                    ->url(fn($record) => $record->location_url)
                    ->openUrlInNewTab()
                    ->icon('heroicon-o-link')
                    ->copyable()
                    ->limit(30),
                TextColumn::make('gallery')
                    ->label('Image Count')
                    ->getStateUsing(fn(Tour $record) => count($record->gallery ?? []) . ' Images'),
                TextColumn::make('includes')
                    ->label('Included Items')
                    ->getStateUsing(fn(Tour $record) => count($record->includes ?? []) > 0 ? 'Yes (' . count($record->includes) . ')' : 'No'),
                TextColumn::make('excludes')
                    ->label('Excluded Items')
                    ->getStateUsing(fn(Tour $record) => count($record->excludes ?? []) > 0 ? 'Yes (' . count($record->excludes) . ')' : 'No'),
                TextColumn::make('important_information')
                    ->label('Important Info')
                    ->getStateUsing(fn(Tour $record) => count($record->important_information ?? []) > 0 ? 'Yes (' . count($record->important_information) . ')' : 'No'),
            ])
            ->filters([
                Tables\Filters\TrashedFilter::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                    Tables\Actions\ForceDeleteBulkAction::make(),
                    Tables\Actions\RestoreBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListTours::route('/'),
            'create' => Pages\CreateTour::route('/create'),
            'edit' => Pages\EditTour::route('/{record}/edit'),
        ];
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->withoutGlobalScopes([
                SoftDeletingScope::class,
            ]);
    }

    public static function canAccess(): bool
    {
        return auth()->user()->hasRole('admin');
    }
}