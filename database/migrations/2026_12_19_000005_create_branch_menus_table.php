<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('branch_menus', function (Blueprint $table) {
            $table->id();
            $table->foreignId('branch_id')->constrained('branches')->cascadeOnDelete();
            $table->foreignId('menu_id')->constrained('menus')->cascadeOnDelete();
            $table->integer('custom_price')->nullable();
            $table->boolean('is_available')->default(true);

            $table->unique(['branch_id', 'menu_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('branch_menus');
    }
};
