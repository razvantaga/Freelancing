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
        // Customer design per order item; drives the design approval queue.
        Schema::create('order_item_designs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_item_id')->constrained()->cascadeOnDelete();
            $table->string('text')->nullable();
            $table->foreignId('font_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('text_color_id')->nullable()->constrained('colors')->nullOnDelete();
            $table->string('image_path')->nullable();
            $table->unsignedInteger('image_size_kb')->nullable();
            $table->decimal('position_x', 5, 2)->nullable();
            $table->decimal('position_y', 5, 2)->nullable();
            $table->enum('status', ['in_review', 'approved', 'needs_changes', 'rejected'])->default('in_review')->index();
            $table->string('warning')->nullable();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_item_designs');
    }
};