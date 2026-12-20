<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('branches', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('slug', 100)->unique();
            $table->enum('type', ['main', 'sub_brand', 'venue'])->default('main');
            $table->text('address');
            $table->string('google_maps_url', 255);
            $table->string('whatsapp_number', 20);
            $table->time('open_time_weekday');
            $table->time('close_time_weekday');
            $table->time('open_time_weekend');
            $table->time('close_time_weekend');
            $table->string('hero_image', 255)->nullable();
            $table->integer('venue_capacity_seated')->nullable();
            $table->integer('venue_capacity_standing')->nullable();
            $table->text('venue_facilities')->nullable();
            $table->string('brochure_pdf_url', 255)->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('branches');
    }
};
