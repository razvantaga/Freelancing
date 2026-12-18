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
        // Print area values are percentages of the product preview.
        Schema::create('product_personalization_settings', function (Blueprint $table) {
            $table->foreignId('product_id')->primary()->constrained()->cascadeOnDelete();
            $table->boolean('allow_text')->default(false);
            $table->boolean('allow_image')->default(false);
            $table->unsignedSmallInteger('max_chars')->nullable();
            $table->unsignedSmallInteger('max_file_size_mb')->nullable();
            $table->decimal('personalization_fee', 10, 2)->default(0);
            $table->unsignedTinyInteger('print_area_left')->default(0);
            $table->unsignedTinyInteger('print_area_top')->default(0);
            $table->unsignedTinyInteger('print_area_width')->default(100);
            $table->unsignedTinyInteger('print_area_height')->default(100);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_personalization_settings');
    }
};