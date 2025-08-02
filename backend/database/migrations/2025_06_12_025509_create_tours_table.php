<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tours', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_package_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('main_image')->nullable();
            $table->json('gallery')->nullable();
            $table->string('location_name')->nullable();
            $table->longText('location_url')->nullable();
            $table->decimal('price', 10, 2)->nullable();
            $table->string('duration')->nullable();
            $table->string('meeting_point')->nullable();
            $table->json('includes')->nullable();
            $table->json('excludes')->nullable();
            $table->json('important_information')->nullable();
            $table->json('what_to_bring')->nullable();
            $table->json('not_suitable_for')->nullable();
            $table->json('not_allowed')->nullable();
            $table->json('itinerary')->nullable();
            
            $table->softDeletes();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tours');
    }
};
