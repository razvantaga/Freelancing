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
        // Analytics sessions behind traffic, sources, devices, countries and funnel charts.
        Schema::create('site_visits', function (Blueprint $table) {
            $table->id();
            $table->string('session_id');
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('source', 50)->nullable();
            $table->enum('device', ['desktop', 'mobile', 'tablet'])->nullable();
            $table->char('country_code', 2)->nullable();
            $table->string('landing_page')->nullable();
            $table->boolean('added_to_cart')->default(false);
            $table->boolean('reached_checkout')->default(false);
            $table->foreignId('order_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamp('started_at')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('site_visits');
    }
};