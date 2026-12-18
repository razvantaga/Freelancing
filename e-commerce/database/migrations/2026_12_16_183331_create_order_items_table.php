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
        // Product name, SKU and price are copied so old orders stay correct after catalog edits.
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->index()->constrained()->cascadeOnDelete();
            $table->foreignId('product_id')->nullable()->index()->constrained()->nullOnDelete();
            $table->foreignId('product_variant_id')->nullable()->constrained()->nullOnDelete();
            $table->string('product_name');
            $table->string('variant_label', 100)->nullable();
            $table->string('sku', 64);
            $table->decimal('unit_price', 10, 2);
            $table->decimal('personalization_fee', 10, 2)->default(0);
            $table->unsignedInteger('quantity');
            $table->decimal('total', 10, 2);
            $table->enum('personalization_type', ['none', 'text', 'image', 'text_image'])->default('none');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};