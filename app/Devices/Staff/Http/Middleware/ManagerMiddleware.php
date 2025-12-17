<?php

namespace App\Devices\Staff\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ManagerMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // Check if the authenticated user is a manager
        if (! Auth::user() || ! Auth::user()->isManager()) {
            abort(403, 'Unauthorized');
        }

        return $next($request);
    }
}
