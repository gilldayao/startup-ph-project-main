<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('first_name');
            $table->string('middle_name')->nullable();
            $table->string('last_name');
            $table->text('image')->nullable();
            $table->enum('role', ['staff', 'manager'])->default('staff');
            $table->string('contact_number');
            $table->string('email')->unique();
            $table->string('password');
            $table->text('bio')->nullable();
            $table->softDeletes();
            $table->text('archived_reason')->nullable()->after('deleted_at');
            $table->timestamp('email_verified_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
