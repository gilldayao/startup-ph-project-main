<?php

namespace App\Domains\Transactions\Jobs;

use App\Models\Transaction;
use Illuminate\Support\Facades\DB; // Import the DB facade
use Vivid\Foundation\Job;

class DeleteTransactionJob extends Job
{
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(private array $validatedData, private Transaction $transaction)
    {
    }

    /**
     * Execute the job.
     *
     * @return mixed
     */
    public function handle()
    {
        DB::beginTransaction();
        try {
            // $this->transaction->users()->detach();
            $this->transaction->update($this->validatedData);
            $this->transaction->delete();
            DB::commit();

            return $this->transaction;
        } catch (\Exception $e) {
            DB::rollBack();

            return ['error' => $e->getMessage()];
        }
    }
}
