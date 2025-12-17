<?php

namespace App\Http\Controllers\Auth;

use App\Features\AuthSessionLoginFeature;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Vivid\Foundation\Http\Controller;

/**
 * @OA\Post(
 *     path="/login",
 *     operationId="login",
 *     tags={"Authentication"},
 *     summary="Authenticate a user",
 *     description="Handles an incoming authentication request, authenticates the user, and generates a new session.",
 *     security={ {"sanctum": {} }},
 *
 *     @OA\RequestBody(
 *         required=true,
 *         description="User credentials",
 *
 *         @OA\JsonContent(
 *             required={"email", "password"},
 *
 *             @OA\Property(property="email", type="string", format="email", example="john@example.com"),
 *             @OA\Property(property="password", type="string", format="password", example="password"),
 *         )
 *     ),
 *
 *     @OA\Response(
 *         response=204,
 *         description="Authentication successful",
 *     ),
 *     @OA\Response(
 *         response=401,
 *         description="Unauthorized: Invalid credentials",
 *     ),
 * )
 *
 * @OA\Post(
 *     path="/logout",
 *     operationId="logout",
 *     tags={"Authentication"},
 *     summary="Destroy an authenticated session",
 *     description="Handles destroying an authenticated session by logging out the user, invalidating the session, and regenerating the session token.",
 *     security={ {"sanctum": {} }},

 *
 *     @OA\Response(
 *         response=204,
 *         description="Session destroyed successfully",
 *     ),
 *     @OA\Response(
 *         response=401,
 *         description="Unauthorized: User not authenticated",
 *     ),
 * )
 */
class AuthenticatedSessionController extends Controller
{
    /**
     * Handle an incoming authentication request.
     *
     * Authenticates a user based on the provided credentials and generates a new session.
     */
    public function store(): JsonResponse
    {
        return $this->serve(AuthSessionLoginFeature::class);
    }
}
