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
        // Address snapshot at checkout time, independent of the customer's address book.
        Schema::create('order_addresses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->enum('type', ['shipping', 'billing']);
            $table->string('first_name', 100);
            $table->string('last_name', 100);
            $table->string('address');
            $table->string('address2')->nullable();
            $table->string('city', 100);
            $table->string('postal_code', 20);
            $table->char('country_code', 2);
            $table->string('phone', 30)->nullable();
            $table->unique(['order_id', 'type'], 'order_addresses_order_type_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_addresses');
    }
};