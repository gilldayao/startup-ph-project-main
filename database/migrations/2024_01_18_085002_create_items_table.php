<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained();
            $table->enum('subcategory', ['item', 'service']);
            $table->string('name');
            $table->enum('status', ['active', 'inactive']);
            $table->text('image')->nullable();
            $table->double('price');
            $table->text('description')->nullable();
            $table->softDeletes();
            $table->text('archived_reason')->nullable()->after('deleted_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
