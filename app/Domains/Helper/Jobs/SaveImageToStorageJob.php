<?php

namespace App\Domains\Helper\Jobs;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Vivid\Foundation\Job;

class SaveImageToStorageJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private array $validatedData, private string $className, private string $storagePath)
    {

    }

    /**
     * Execute the job.
     *
     * @return array
     */
    public function handle(Request $request)
    {
        $model = $this->className;
        if ($request->hasFile('image')) {
            if ($model && is_object($model)) {
                if ($model->image) {
                    Storage::disk('public')->delete($model->image);
                }
            }
            $imageName = Str::uuid()->toString().'.'.$request->file('image')->getClientOriginalExtension();
            $imagePath = $request->file('image')->storeAs($this->storagePath, $imageName, 'public');
            $this->validatedData['image'] = $imagePath;
        }

        return $this->validatedData;
    }
}
