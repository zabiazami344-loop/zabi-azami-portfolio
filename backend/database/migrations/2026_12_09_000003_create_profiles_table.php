<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('first_name', 100);
            $table->string('last_name', 100);
            $table->string('full_name', 200);
            $table->string('title', 200);
            $table->string('tagline', 255)->nullable();
            $table->text('intro')->nullable();
            $table->longText('bio')->nullable();
            $table->longText('about_approach')->nullable();
            $table->string('profile_image_path')->nullable();
            $table->string('email_public', 150)->nullable();
            $table->string('location', 150)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};
