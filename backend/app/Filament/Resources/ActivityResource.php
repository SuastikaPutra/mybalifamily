<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ActivityResource\Pages;
use App\Models\Activity;
use Filament\Forms;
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
use Illuminate\Database\Eloquent\SoftDeletingScope;

class ActivityResource extends Resource
{
    protected static ?string $model = Activity::class;

    protected static ?string $navigationIcon = 'heroicon-o-sparkles';

    // Optional: Add a label for the resource in the navigation
    protected static ?string $modelLabel = 'Activity';
    protected static ?string $pluralModelLabel = 'Activities';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Section::make('Basic Activity Information')->schema([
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
                        ->unique(ignoreRecord: true, table: Activity::class),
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
                        ->url() // URL validation
                        ->prefix('https://')
                        ->helperText('Enter the Google Maps URL for this location, e.g.: https://maps.google.com/your-location')
                        ->nullable(),
                    TextInput::make('price')
                        ->numeric()
                        ->prefix('USD')
                        ->required(),
                    TextInput::make('duration')
                        ->nullable()
                        ->placeholder('Example: 4 Hours, Full Day'),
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
                        ->itemLabel(fn (array $state): ?string => $state['item'] ?? null) // Display item as label
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0) // Can be empty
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
                        ->itemLabel(fn (array $state): ?string => $state['item'] ?? null)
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
                        ->itemLabel(fn (array $state): ?string => Str::limit($state['item'] ?? '', 50)) // Limit label for brevity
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
                        ->itemLabel(fn (array $state): ?string => $state['item'] ?? null)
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
                        ->itemLabel(fn (array $state): ?string => Str::limit($state['item'] ?? '', 50))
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
                        ->itemLabel(fn (array $state): ?string => Str::limit($state['item'] ?? '', 50))
                        ->defaultItems(1)
                        ->collapsible()
                        ->minItems(0)
                        ->nullable()
                        ->addActionLabel('Add Rule'),
                ])->columns(1),

                Section::make('Activity Images')->schema([
                    FileUpload::make('main_image')
                        ->label('Main Activity Image')
                        ->image()
                        ->disk('public')
                        ->directory('activity-main-images')
                        ->nullable(),
                    FileUpload::make('gallery')
                        ->label('Activity Gallery Images')
                        ->multiple()
                        ->image()
                        ->disk('public')
                        ->directory('activity-gallery-images')
                        ->reorderable()
                        ->appendFiles()
                        ->downloadable()
                        ->deletable(true)
                        ->nullable(),
                ])->columns(1),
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
                TextColumn::make('price')
                    ->money('USD')
                    ->sortable(),
                TextColumn::make('duration'),
                TextColumn::make('location_name')
                    ->label('Location Name'),
                TextColumn::make('location_url')
                    ->label('Location URL')
                    ->url(fn ($record) => $record->location_url)
                    ->openUrlInNewTab()
                    ->icon('heroicon-o-link')
                    ->copyable()
                    ->limit(30),
                TextColumn::make('gallery')
                    ->label('Image Count')
                    ->getStateUsing(fn (Activity $record) => count($record->gallery ?? []).' Images'), // Translated count
                TextColumn::make('includes')
                    ->label('Included Items')
                    ->getStateUsing(fn (Activity $record) => count($record->includes ?? []) > 0 ? 'Yes (' . count($record->includes) . ')' : 'No'), // Translated status
                TextColumn::make('excludes')
                    ->label('Excluded Items')
                    ->getStateUsing(fn (Activity $record) => count($record->excludes ?? []) > 0 ? 'Yes (' . count($record->excludes) . ')' : 'No'), // Translated status
                TextColumn::make('important_information')
                    ->label('Important Info')
                    ->getStateUsing(fn (Activity $record) => count($record->important_information ?? []) > 0 ? 'Yes (' . count($record->important_information) . ')' : 'No'), // Translated status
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
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListActivities::route('/'),
            'create' => Pages\CreateActivity::route('/create'),
            'edit' => Pages\EditActivity::route('/{record}/edit'),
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