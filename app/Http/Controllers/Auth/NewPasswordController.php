<?php

namespace App\Http\Controllers\Auth;

use App\Features\PasswordResetFeature;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;
use Vivid\Foundation\Http\Controller;

/**
 * @OA\Post(
 *     path="/reset-password",
 *     operationId="resetPassword",
 *     tags={"Authentication"},
 *     summary="Reset user password",
 *     description="Handles an incoming request to reset the user's password.",
 *     security={{"sanctum": {}}},
 *
 *     @OA\RequestBody(
 *         required=true,
 *         description="User's password reset information",
 *
 *         @OA\JsonContent(
 *             required={"token", "email", "password", "password_confirmation"},
 *
 *             @OA\Property(property="token", type="string", description="Password reset token"),
 *             @OA\Property(property="email", type="string", format="email", description="User's email address"),
 *             @OA\Property(property="password", type="string", format="password", description="New password"),
 *             @OA\Property(property="password_confirmation", type="string", format="password", description="Confirmation of the new password"),
 *         )
 *     ),
 *
 *     @OA\Response(
 *         response=200,
 *         description="Password reset successful",
 *
 *         @OA\JsonContent(
 *             type="object",
 *
 *             @OA\Property(property="status", type="string", example="passwords.reset"),
 *         )
 *     ),
 *
 *     @OA\Response(
 *         response=422,
 *         description="Validation error",
 *
 *         @OA\JsonContent(
 *             type="object",
 *
 *             @OA\Property(property="email", type="array", @OA\Items(type="string")),
 *             @OA\Property(property="password", type="array", @OA\Items(type="string")),
 *             @OA\Property(property="token", type="array", @OA\Items(type="string")),
 *         )
 *     ),
 * )
 */
class NewPasswordController extends Controller
{
    /**
     * Handle an incoming new password request.
     *
     * @throws ValidationException
     */
    public function store(): JsonResponse
    {
        return $this->serve(PasswordResetFeature::class);
    }
}
