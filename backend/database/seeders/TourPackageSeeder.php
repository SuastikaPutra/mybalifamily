<?php

namespace Database\Seeders;

use App\Models\TourPackage;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TourPackageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        TourPackage::create([
            'name' => 'Ubud Adventure',
            'slug' => 'ubud-adventure',
            'description' => 'Explore the cultural heart of Bali with our Ubud Adventure package.'
        ]);

        TourPackage::create([
            'name' => 'Kintamani Experience',
            'slug' => 'kintamani-experience',
            'description' => 'Enjoy the cool mountain breeze and volcano view in Kintamani.'
        ]);
    }
}
