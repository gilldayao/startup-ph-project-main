<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('client_id')->constrained();
            $table->foreignId('mode_of_payment_id')->constrained()->onDelete('cascade');
            $table->string('slug')->nullable()->default('');
            $table->string('ref_number')->nullable();
            $table->enum('status', ['paid', 'pending'])->default('pending');
            $table->text('notes')->nullable();
            $table->double('discount')->nullable();
            $table->double('total')->nullable();
            $table->timestamp('date_time');
            $table->softDeletes();
            $table->text('archived_reason')->nullable()->after('deleted_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
