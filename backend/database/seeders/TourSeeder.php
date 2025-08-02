<?php

namespace Database\Seeders;

use App\Models\Tour;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class TourSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        $ubud = TourPackage::where('slug', 'ubud-adventure')->first();
        $kintamani = TourPackage::where('slug', 'kintamani-experience')->first();

        Tour::create([
            'tour_package_id' => $ubud->id,
            'title' => 'Campuhan Ridge Walk',
            'slug' => 'campuhan-ridge-walk',
            'description' => 'A beautiful and peaceful hiking trail in Ubud.',
            'price' => 250000,
        ]);

        Tour::create([
            'tour_package_id' => $ubud->id,
            'title' => 'Tegalalang Rice Terrace',
            'slug' => 'tegalalang-rice-terrace',
            'description' => 'Iconic rice terraces with a stunning view.',
            'price' => 300000,
        ]);

        Tour::create([
            'tour_package_id' => $kintamani->id,
            'title' => 'Mount Batur Sunrise Trekking',
            'slug' => 'mount-batur-sunrise',
            'description' => 'Hike up Mount Batur and enjoy a sunrise view from the top.',
            'price' => 400000,
        ]);
    }
}
